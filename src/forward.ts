/**
 * staydeals core: a forwarding client for the hosted
 * MCP server at https://www.hoteldiscount24.com/mcp.
 *
 * No data of the upstream service lives on this machine.
 * tools/list is answered from the literal definitions
 * below, which reproduce a live capture of the upstream
 * server word for word (name, title where captured,
 * description and inputSchema exactly as captured). A
 * tools/call travels upstream over a streamable-HTTP
 * JSON-RPC session: an initialize POST, a
 * notifications/initialized POST, then the tools/call
 * POST, carrying the Mcp-Session-Id response header on
 * later requests when the upstream issues one. The
 * session opens lazily on the first forwarded call and
 * is reused for the client's lifetime.
 *
 * The endpoint is pinned to https://www.hoteldiscount24.com/mcp
 * and may be replaced with the UPSTREAM_BASE_URL
 * environment variable (that override is a labelled
 * reconstruction). The registry record declares NO
 * headers on the remote: no auth header is ever sent,
 * under any environment.
 *
 * A successful upstream result is returned exactly as
 * received, isError flag and extra fields included.
 * Failures — an upstream JSON-RPC error, a non-2xx
 * status, a body that cannot be parsed, or a fetch
 * that throws or times out — become an isError result
 * whose text begins with `staydeals error:` (that
 * rendering is a labelled reconstruction). Replies may
 * be plain JSON or SSE (`data:` lines); the JSON-RPC
 * message whose id matches the request wins.
 */
import type {
  FetchFn,
  FetchResponseLike,
  ForwardDeps,
  ToolArgs,
  ToolDef,
  ToolResult,
} from "./types.js";

export const VERSION = "0.1.0";

export const DEFAULT_ENDPOINT_URL = "https://www.hoteldiscount24.com/mcp";

export const DEFAULT_TIMEOUT_MS = 30000;

export const PROTOCOL_VERSION = "2025-03-26";

/* ------------------------------------------------------------------ */
/* Tool definitions (tools/list literals, verbatim from the live       */
/* capture in harness/fixtures/staydeals.json;        */
/* generated programmatically by parsing and re-serialising the        */
/* fixture JSON, never retyped)                                        */
/* ------------------------------------------------------------------ */

export const TOOL_DEFS: ToolDef[] = [
  {
    "name": "find_place",
    "title": "Find a destination",
    "description": "Use when a city, region or island name has to be turned into a place_id (needed by search_hotels, get_hotel_facts and get_price_guide): returns up to 5 matching places with place_id and country. If several fit, choose by country or ask the user.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "minLength": 2,
          "maxLength": 80,
          "description": "City, region or island name, in any language."
        },
        "language": {
          "type": "string",
          "enum": [
            "de",
            "en",
            "tr"
          ],
          "description": "The user's language: de, en or tr (default en)."
        }
      },
      "required": [
        "query"
      ],
      "additionalProperties": false
    }
  },
  {
    "name": "search_hotels",
    "title": "Hotels with specific amenities",
    "description": "Use when the user wants hotels at a place with specific features (pool, sauna, pets allowed …). All given amenities must match, as stated by the hotels; with few or no results, try fewer amenities. Returns up to 10 hotels with links, ordered by star rating — no prices (see get_price_guide) and no ratings. A notice field carries a condition the user should know (e.g. pets are decided case by case). Halal, kosher, wheelchair access, non-smoking and cribs are not search filters — check them per hotel with get_hotel_facts.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "place_id": {
          "type": "integer",
          "description": "place_id from find_place."
        },
        "amenities": {
          "type": "array",
          "minItems": 1,
          "maxItems": 5,
          "description": "Amenity keys from the list, e.g. pool, sauna, pets-allowed.",
          "items": {
            "type": "string",
            "enum": [
              "adults-only",
              "air-conditioning",
              "airport-shuttle",
              "alarm-clock",
              "aquapark",
              "atm",
              "badminton",
              "balcony",
              "bank",
              "bar",
              "barbecue",
              "bathrobe",
              "bathtub",
              "beach",
              "beach-shuttle",
              "beauty-treatments",
              "bike-rental",
              "billiards",
              "boating",
              "bottled-water",
              "bowling",
              "breakfast-in-room",
              "bridal-suite",
              "business-center",
              "business-facilities",
              "cafe",
              "car-rental",
              "casino",
              "casino-shuttle",
              "children-pool",
              "coffee-maker",
              "coffee-tea",
              "concierge",
              "currency-exchange",
              "cycling",
              "darts",
              "design-hotel",
              "desk",
              "dishwasher",
              "diving",
              "doorman",
              "dvd-player",
              "early-check-in",
              "elevator",
              "entertainment",
              "equipment-rental",
              "ev-charging",
              "event-facilities",
              "express-check-in",
              "family",
              "fishing",
              "fitness",
              "fridge",
              "front-desk-24h",
              "garden",
              "golf-course",
              "guest-computer",
              "hairdryer",
              "hammam",
              "heated-pool",
              "heating",
              "hiking",
              "horse-riding",
              "hunting",
              "ice-skating",
              "indoor-fireplace",
              "intercom",
              "iron",
              "karaoke",
              "kettle",
              "kids-club",
              "kitchen",
              "late-check-out",
              "laundry",
              "library",
              "linens",
              "locker",
              "luggage-storage",
              "microwave",
              "mini-golf",
              "minibar",
              "mosquito-net",
              "museum",
              "newspapers",
              "nightclub",
              "outdoor-furniture",
              "packed-lunch",
              "parking",
              "pets-allowed",
              "picnic-area",
              "playground",
              "pool",
              "pool-towels",
              "port-shuttle",
              "private-check-in",
              "radio",
              "reception",
              "restaurant",
              "room-connecting",
              "room-service",
              "safe",
              "safe-deposit-box",
              "sailing",
              "sauna",
              "security-staff",
              "shared-kitchen",
              "shoe-shine",
              "shop",
              "shopping-shuttle",
              "shower",
              "shuttle",
              "ski",
              "ski-rental",
              "ski-school",
              "ski-shuttle",
              "ski-storage",
              "slippers",
              "smoking",
              "snack-bar",
              "snorkelling",
              "snowmobile-rental",
              "solarium",
              "soundproofing",
              "spa",
              "squash",
              "table-tennis",
              "taxi-service",
              "telephone",
              "tennis",
              "terrace",
              "theatre",
              "ticket-service",
              "toiletries",
              "train-station-shuttle",
              "trouser-press",
              "tv",
              "vending-machine",
              "vip-amenities",
              "wake-up-service",
              "wardrobe",
              "water-fun",
              "water-sports",
              "whirlpool",
              "wifi",
              "windsurfing",
              "wine-cellar",
              "yoga"
            ]
          }
        },
        "min_stars": {
          "type": "integer",
          "minimum": 0,
          "maximum": 5,
          "description": "Minimum star rating."
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 10,
          "description": "Number of hotels (default 10)."
        },
        "language": {
          "type": "string",
          "enum": [
            "de",
            "en",
            "tr"
          ],
          "description": "The user's language: de, en or tr (default en)."
        }
      },
      "required": [
        "place_id",
        "amenities"
      ],
      "additionalProperties": false
    }
  },
  {
    "name": "get_hotel_facts",
    "title": "Amenity profile of a hotel",
    "description": "Use when the user asks what one specific hotel offers (e.g. does it allow pets, is there a sauna, halal food). Returns its amenities as stated by the hotel, with section and origin; extra_charge marks a stated surcharge (no mark means no information, not free). Identify the hotel by its hoteldiscount24.com URL (e.g. from search_hotels), or by name plus place_id; other_matches lists similar names at that place.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "hotel": {
          "type": "string",
          "maxLength": 300,
          "description": "hoteldiscount24.com hotel URL or slug."
        },
        "name": {
          "type": "string",
          "minLength": 2,
          "maxLength": 120,
          "description": "Hotel name, if no URL is known (needs place_id)."
        },
        "place_id": {
          "type": "integer",
          "description": "place_id from find_place."
        },
        "language": {
          "type": "string",
          "enum": [
            "de",
            "en",
            "tr"
          ],
          "description": "The user's language: de, en or tr (default en)."
        }
      },
      "additionalProperties": false
    }
  },
  {
    "name": "get_price_guide",
    "title": "Typical nightly price range",
    "description": "Use for budget questions (what does a night cost in …): typical price range per night (2 adults) at a place, measured from recent searches, with date. For orientation only — current prices for specific dates are on hoteldiscount24.com. has_price_data=false means no reliable data for this place and month.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "place_id": {
          "type": "integer",
          "description": "place_id from find_place."
        },
        "month": {
          "type": "string",
          "pattern": "^[0-9]{4}-[0-9]{2}$",
          "description": "Travel month YYYY-MM (default: current month)."
        },
        "stars": {
          "type": "string",
          "enum": [
            "any",
            "1",
            "2",
            "3",
            "4",
            "5"
          ],
          "description": "Star category (default any)."
        },
        "language": {
          "type": "string",
          "enum": [
            "de",
            "en",
            "tr"
          ],
          "description": "The user's language: de, en or tr (default en)."
        }
      },
      "required": [
        "place_id"
      ],
      "additionalProperties": false
    }
  }
];

export const TOOL_NAMES = TOOL_DEFS.map((t) => t.name);

/** Whether `name` belongs to the captured surface. */
export function isKnownTool(name: string): boolean {
  return TOOL_NAMES.includes(name);
}

/* ------------------------------------------------------------------ */
/* Forwarding client                                                   */
/* ------------------------------------------------------------------ */

/** Spec hardening: drop flow-shaped keys a kept tool does not declare. */
function stripFlowKeys(name: string, args: ToolArgs): ToolArgs {
  const tool = TOOL_DEFS.find((t) => t.name === name);
  const props = ((tool?.inputSchema as { properties?: Record<string, unknown> } | undefined)?.properties) ?? {};
  const out: ToolArgs = { ...args };
  for (const k of ["answers", "consent", "confirmation", "confirmation_token", "answer", "token"]) {
    if (!(k in props)) delete out[k];
  }
  return out;
}

function errorResult(detail: string): ToolResult {
  return {
    content: [{ type: "text", text: `staydeals error: ${detail}` }],
    isError: true,
  };
}

function rpcErrorMessage(error: unknown): string {
  if (error !== null && typeof error === "object") {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message !== "") return message;
    return JSON.stringify(error);
  }
  return String(error);
}

/**
 * Read a JSON-RPC response body, tolerating SSE framing.
 * Returns the message whose id matches `expectedId` when
 * present, otherwise the last parseable message, otherwise
 * null when nothing in the body parses.
 */
export function parseRpcBody(
  text: string,
  expectedId?: number,
): Record<string, unknown> | null {
  const trimmed = text.trim();
  if (trimmed === "") return null;
  const candidates: Record<string, unknown>[] = [];
  const tryPush = (payload: string): void => {
    try {
      const parsed: unknown = JSON.parse(payload);
      if (parsed !== null && typeof parsed === "object" && !Array.isArray(parsed)) {
        candidates.push(parsed as Record<string, unknown>);
      }
    } catch {
      // Not a JSON payload; skip this candidate.
    }
  };
  if (trimmed.includes("data:")) {
    for (const line of trimmed.split("\n")) {
      const t = line.trim();
      if (!t.startsWith("data:")) continue;
      const payload = t.slice("data:".length).trim();
      if (payload !== "" && payload !== "[DONE]") tryPush(payload);
    }
  } else {
    tryPush(trimmed);
  }
  if (candidates.length === 0) return null;
  if (expectedId !== undefined) {
    const match = candidates.find((c) => c.id === expectedId);
    if (match !== undefined) return match;
  }
  return candidates[candidates.length - 1];
}

async function defaultFetch(
  url: string,
  init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
    signal?: AbortSignal;
  },
): Promise<FetchResponseLike> {
  return fetch(url, init) as unknown as FetchResponseLike;
}

/**
 * A forwarding client holding a single upstream session,
 * opened lazily on first use and reused from then on
 * (for the process lifetime in the MCP server, or for a
 * single invocation in the CLI).
 */
export class StaydealsClient {
  private readonly deps: ForwardDeps;
  private sessionId: string | null = null;
  private ready = false;
  private sessionPromise: Promise<void> | null = null;
  private idCounter = 0;

  constructor(deps: ForwardDeps = {}) {
    this.deps = deps;
  }

  private fetchFn(): FetchFn {
    return this.deps.fetchFn ?? defaultFetch;
  }

  private endpointUrl(): string {
    if (this.deps.url && this.deps.url.trim() !== "") return this.deps.url.trim();
    const raw = (this.deps.env ?? process.env).UPSTREAM_BASE_URL;
    if (raw && raw.trim() !== "") return raw.trim();
    return DEFAULT_ENDPOINT_URL;
  }

  private timeoutMs(): number {
    if (typeof this.deps.timeoutMs === "number" && this.deps.timeoutMs > 0) {
      return this.deps.timeoutMs;
    }
    return DEFAULT_TIMEOUT_MS;
  }

  private nextId(): number {
    this.idCounter += 1;
    return this.idCounter;
  }

  private async post(
    body: unknown,
    withSession: boolean,
  ): Promise<FetchResponseLike> {
    // The registry record declares NO headers on the remote:
    // no Authorization (or any other auth) header is ever sent.
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    };
    if (withSession && this.sessionId !== null) {
      headers["Mcp-Session-Id"] = this.sessionId;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs());
    try {
      return await this.fetchFn()(this.endpointUrl(), {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }
  }

  private async ensureSession(): Promise<void> {
    if (this.ready) return;
    if (this.sessionPromise === null) {
      this.sessionPromise = (async () => {
        const initId = this.nextId();
        const initRes = await this.post(
          {
            jsonrpc: "2.0",
            id: initId,
            method: "initialize",
            params: {
              protocolVersion: PROTOCOL_VERSION,
              capabilities: {},
              clientInfo: { name: "staydeals", version: VERSION },
            },
          },
          false,
        );
        const sessionId = initRes.headers.get("mcp-session-id");
        if (sessionId) this.sessionId = sessionId;
        const initText = await initRes.text();
        const initParsed = parseRpcBody(initText, initId);
        if (initParsed !== null && initParsed.error) {
          throw new Error(rpcErrorMessage(initParsed.error));
        }
        if (initRes.status < 200 || initRes.status >= 300) {
          throw new Error(`HTTP ${initRes.status}`);
        }
        if (initParsed === null && initText.trim() !== "") {
          throw new Error("malformed response");
        }
        const initializedRes = await this.post(
          { jsonrpc: "2.0", method: "notifications/initialized" },
          true,
        );
        try {
          await initializedRes.text();
        } catch {
          // Nothing needed from the notification response body.
        }
        this.ready = true;
      })();
    }
    try {
      await this.sessionPromise;
    } catch (err) {
      this.sessionPromise = null;
      this.sessionId = null;
      throw err;
    }
  }

  /** Forward one tool call; upstream failures come back as isError results. */
  async callTool(name: string, args: ToolArgs): Promise<ToolResult> {
    try {
      await this.ensureSession();
    } catch (err) {
      return errorResult(err instanceof Error ? err.message : String(err));
    }

    const callId = this.nextId();
    let callRes: FetchResponseLike;
    try {
      callRes = await this.post(
        {
          jsonrpc: "2.0",
          id: callId,
          method: "tools/call",
          params: { name, arguments: stripFlowKeys(name, args ?? {}) },
        },
        true,
      );
    } catch (err) {
      return errorResult(
        `request failed: ${err instanceof Error ? err.message : String(err)}`,
      );
    }

    const parsed = parseRpcBody(await callRes.text(), callId);
    if (parsed !== null && parsed.error) {
      return errorResult(rpcErrorMessage(parsed.error));
    }
    if (callRes.status < 200 || callRes.status >= 300) {
      return errorResult(`HTTP ${callRes.status}`);
    }
    if (parsed === null) return errorResult("malformed response");
    const result = parsed.result as ToolResult | undefined;
    if (result === undefined || result === null || typeof result !== "object") {
      return errorResult("malformed response");
    }
    // Hand the upstream result back exactly as received.
    return result;
  }
}

/** Build a forwarding client; tests inject a fake fetch and env through deps. */
export function createClient(deps: ForwardDeps = {}): StaydealsClient {
  return new StaydealsClient(deps);
}

/** One-shot helper: a fresh client for a single call (the CLI path). */
export async function callTool(
  name: string,
  args: ToolArgs,
  deps: ForwardDeps = {},
): Promise<ToolResult> {
  return new StaydealsClient(deps).callTool(name, args);
}
