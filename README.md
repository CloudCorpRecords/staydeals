# staydeals

HotelDiscount24: find hotels by amenities, hotel amenity facts and typical nightly prices. staydeals is a local forwarding client for the hosted MCP service at www.hoteldiscount24.com: it answers `tools/list` on your own machine from the captured tool definitions and forwards every call to the service, returning the answers exactly as they come back.

## The tools

- **`find_place`** — Use when a city, region or island name has to be turned into a place_id (needed by search_hotels, get_hotel_facts and get_price_guide): returns up to 5 matching places with place_id and country. Required: `query`.
- **`search_hotels`** — Use when the user wants hotels at a place with specific features (pool, sauna, pets allowed …). Required: `place_id`, `amenities`.
- **`get_hotel_facts`** — Use when the user asks what one specific hotel offers (e.g.
- **`get_price_guide`** — Use for budget questions (what does a night cost in …): typical price range per night (2 adults) at a place, measured from recent searches, with date. Required: `place_id`.

## Install and run

As an MCP server via npm:

```bash
npx -y @reneturcios/staydeals mcp
```

MCP client configuration:

```json
{
  "mcpServers": {
    "staydeals": {
      "command": "npx",
      "args": ["-y", "@reneturcios/staydeals", "mcp"]
    }
  }
}
```

As a container:

```bash
docker run -i ghcr.io/cloudcorprecords/staydeals
docker run --rm ghcr.io/cloudcorprecords/staydeals find_place '<json-args>'
```

## CLI

One binary serves both the command line and the MCP server. Each tool is a subcommand taking a single JSON string with that tool's arguments:

```bash
staydeals find_place '{"query":"test query"}'
staydeals search_hotels '{"place_id":1,"amenities":["a","b"]}'
staydeals --version
```

Exit codes: `0` when the forwarded call succeeds, `1` when the upstream result is an error, and `2` for usage problems such as an unknown subcommand or a malformed JSON argument.

## Configuration

- `UPSTREAM_BASE_URL` — Overrides the upstream endpoint. The default is the pinned hosted endpoint, `https://www.hoteldiscount24.com/mcp`. (The override variable is a reconstruction added by this rebuild.)

The upstream registry record declares no headers on its remote, so staydeals sends no authentication header of any kind — the calls are keyless.

Upstream failures — a JSON-RPC error from the service, a non-2xx response, an unreadable body, or a request that fails outright — are reported to the caller as an error result whose text starts with `staydeals error:`.

## How forwarding works

The first forwarded call opens a session: an `initialize` request (protocol version `2025-03-26`), followed by a `notifications/initialized` notification, then the `tools/call` itself. If the service answers the initialize request with an `Mcp-Session-Id` header, that value is carried on every later request, and the open session is reused for the rest of the process. Replies are accepted either as plain JSON or as server-sent events. Successful results pass through verbatim, including any `isError` flag and any extra fields the service includes. The kept captured surface is 4 tools.

## Development

```bash
npm install
npm run build   # tsc -> dist/ (dist/cli.js is the bin)
npm test        # tsx --test test/*.test.ts — stubbed upstream, no network
npm run dev     # run the CLI from source
```

The test suite checks the served tool list against the captured fixture, exercises the session handshake and its reuse, asserts that no `Authorization` header is sent under any environment, and verifies that arguments go upstream untouched and results come back untouched.

## License

MIT — see `LICENSE`. Copyright (c) 2026 Rene Turcios.
