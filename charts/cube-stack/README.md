# cube-stack

### version: 0.3.0<!-- x-release-please-version -->

![AppVersion: 0.31.6](https://img.shields.io/badge/AppVersion-0.31.6-informational?style=flat-square)

Cube Stack is an Umbrella Chart that contains everything needed to run Cube in production.

## Requirements

| Repository | Name | Version |
|------------|------|---------|
| https://charts.bitnami.com/bitnami | redis | 17.17.* |
| oci://ghcr.io/pelotech/charts | cubejs | 0.3.1 |
| oci://ghcr.io/pelotech/charts | cubestore | 0.3.1 |

## Values

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| global.cubejs.enabled | bool | `true` |  |
| global.cubestore.enabled | bool | `true` |  |
| global.redis.enabled | bool | `true` |  |
| redis.image.repository | string | `"bitnamilegacy/redis"` |  |

