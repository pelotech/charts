FROM denoland/deno:alpine@sha256:745ae2e79e43783b1847e2ab2af42d1ce86ae16ac8c48957ced7c227483b4ff4

LABEL authors="Jared Davis <jared.davis@pelo.tech>"

WORKDIR /keyserver

COPY deno.json deno.json
COPY deno.lock deno.lock
COPY main.ts main.ts

RUN deno install --entrypoint main.ts

CMD [ "deno", "run", "--allow-net", "--allow-env", "--allow-read", "--allow-write", "main.ts" ]
