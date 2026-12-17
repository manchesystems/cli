![Manche CLI](assets/banner.svg)

# Manche CLI

The CLI processes local JSON snapshots with a pinned, vendored copy of Manche Core. Output is JSON on stdout; errors go to stderr with nonzero exit status.

## Commands

```sh
node src/index.mjs inspect examples/snapshot.json
node src/index.mjs impact examples/snapshot.json 0xbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb 2
node src/index.mjs diff examples/snapshot.json examples/snapshot.json
node src/index.mjs inspect examples/snapshot.json > report.json
```

No RPC calls or transactions are performed.

## Development

Node.js 22+. No external packages.

```sh
git clone https://github.com/manchesystems/cli.git
cd cli
npm test
```

## Layout

- `src/`: entrypoint and implementation
- `vendor/`: pinned Core implementation and license
- `examples/`: synthetic snapshot fixture
- `test/`: unit tests

## Status

Local experimental baseline; production Robinhood Chain integration is planned, not established.

[Architecture](https://github.com/manchesystems/docs) · [Ecosystem](https://github.com/manchesystems) · [Website](https://manchesystems.pro) · [X](https://x.com/MancheSystemsHQ)

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [License](LICENSE)
