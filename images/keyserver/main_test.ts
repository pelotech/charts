import { assertEquals, assertNotEquals } from '@std/assert';

const start = (dir: string, trust = '') =>
  new Deno.Command(Deno.execPath(), {
    args: ['run', '--allow-all', 'main.ts'],
    env: { PGRST_JWT_SECRET: `@${dir}/jwks.json`, PGRST_JWK_TRUST: trust },
    stdout: 'null',
    stderr: 'null',
  }).spawn();

const publicKeys = async () => {
  for (let i = 0; i < 100; i++) {
    try {
      return await (await fetch('http://localhost:8000/jwks')).json();
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error('keyserver did not start');
};

Deno.test('keeps its signing key after a restart', async () => {
  const run = async (dir: string) => {
    const server = start(dir);
    try {
      return await publicKeys();
    } finally {
      server.kill();
      await server.status;
    }
  };
  const dir = await Deno.makeTempDir();
  const first = await run(dir);

  assertEquals(await run(dir), first);
  assertEquals(JSON.parse(await Deno.readTextFile(`${dir}/jwks.json`)), first);
  assertEquals('d' in first.keys[0], false);
  assertNotEquals(await run(await Deno.makeTempDir()), first);
});

Deno.test('serves its own key when a trusted issuer is down', async () => {
  const server = start(await Deno.makeTempDir(), 'http://localhost:1/certs');
  try {
    assertEquals((await publicKeys()).keys.length, 1);
  } finally {
    server.kill();
    await server.status;
  }
});
