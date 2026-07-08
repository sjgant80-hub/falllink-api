# @ai-native-solutions/falllink-api

Express HTTP wrapper around the [FallLink SDK](https://github.com/sjgant80-hub/falllink-sdk) signaling primitives. Encode/decode WebRTC offer/answer bundles and mint peer IDs from any service — useful when your signaling broker is a plain HTTP endpoint.

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| `GET`  | `/` | Service manifest |
| `GET`  | `/health` | `{ ok: true, ts }` |
| `GET`  | `/defaults` | Default STUN servers + signal channel |
| `POST` | `/mint-peer-id` | `{ prefix? }` → `{ peerId }` |
| `POST` | `/encode-bundle` | `{ payload }` → `{ bundle }` |
| `POST` | `/decode-bundle` | `{ bundle }` → `{ payload }` |
| `POST` | `/inspect-bundle` | `{ bundle }` → `{ kind, from, peerId, sdpType, byteSize }` |

## Run

```bash
npm install
npm start
# falllink-api listening on :8787
```

## Docker

```bash
docker compose up -d
# or
docker build -t falllink-api .
docker run -p 8787:8787 falllink-api
```

## Curl smoke test

```bash
curl http://localhost:8787/health
# {"ok":true,"ts":...}

curl http://localhost:8787/defaults
# {"stunServers":[{"urls":"stun:stun.l.google.com:19302"},...],"signalChannel":"fall-signal"}

curl -X POST http://localhost:8787/mint-peer-id \
  -H 'content-type: application/json' \
  -d '{"prefix":"alice"}'
# {"peerId":"alice-a1b2c3d4"}

curl -X POST http://localhost:8787/encode-bundle \
  -H 'content-type: application/json' \
  -d '{"payload":{"__fl":"offer","from":"me","peerId":"offer-x","sdp":{"type":"offer","sdp":"v=0..."}}}'
# {"bundle":"eyJfX2ZsIjoib2ZmZXIi..."}

curl -X POST http://localhost:8787/inspect-bundle \
  -H 'content-type: application/json' \
  -d '{"bundle":"eyJfX2ZsIjoib2ZmZXIi..."}'
# {"kind":"offer","from":"me","peerId":"offer-x","sdpType":"offer","byteSize":...}
```

## Environment

- `PORT` — HTTP port (default `8787`)

## Companion packages

- [`@ai-native-solutions/falllink-sdk`](https://github.com/sjgant80-hub/falllink-sdk) — the underlying WebRTC library
- [`@ai-native-solutions/falllink-mcp`](https://github.com/sjgant80-hub/falllink-mcp) — MCP stdio server

## License

MIT · AI-Native Solutions · 2026.
