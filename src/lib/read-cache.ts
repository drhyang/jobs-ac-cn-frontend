/**
 * Edge-cache policy for Board API reads (Cloudflare Workers).
 *
 * The anonymous/authed split is a SECURITY invariant: a request carrying an
 * `Authorization` bearer, an `X-Board-Access` grant, or the versioned Apply
 * capability sees a response that must NEVER be served from a shared cache.
 * The Cloudflare edge cache is keyed by URL, not
 * by request header, and the anonymous and authed views of a listing share one
 * URL — so this hook does two things, together, and they are load-bearing as a
 * pair:
 *
 *   1. Only anonymous legacy GETs (no bearer, no grant, no capability) opt
 *      into `cf.cacheEverything`,
 *      so only the genuinely public "shared-cacheable" view is ever written to
 *      the edge cache.
 *   2. Every authed/grant/capable read AND every mutation is pinned to
 *      `cache: 'no-store'`, so it neither reads nor writes that cache — an
 *      authed or capability-aware viewer can never be served the URL-keyed
 *      anonymous body. (Needs a Workers compatibility date with `cache`
 *      support; ours is 2025-09-02.)
 *
 * All TTLs live here, in one place. Do not scatter `cacheTtl` literals across
 * the server functions.
 */
import type { BoardRequest } from '@cavuno/board';

/** Read-cache TTLs, in seconds — the single source of truth. */
export const READ_CACHE_TTL = {
  /** Public content lists + details (jobs, companies, blog, salaries, taxonomy). */
  content: 60,
  /** Board-global reads that rarely change (board context/SEO, employer plans). */
  boardGlobal: 300,
} as const;

type BoardGlobalCacheOptions = {
  cf: {
    cacheEverything: true;
    cacheTtlByStatus: Record<string, number>;
  };
};

/** Workers augments `RequestInit` with a `cf` object; the SDK passes it through. */
type WorkersRequestInit = RequestInit & {
  cf?: {
    cacheEverything?: boolean;
    cacheTtlByStatus?: Record<string, number>;
  };
};

/**
 * FetchOptions a call site passes to tag a board-global anonymous read with the
 * longer TTL (e.g. the employer offer gate). References the named constant so
 * the number stays in one place.
 */
export function boardGlobalReadCache(): BoardGlobalCacheOptions {
  return {
    cf: {
      cacheEverything: true,
      cacheTtlByStatus: {
        '200-499': READ_CACHE_TTL.boardGlobal,
        '500-599': -1,
      },
    },
  };
}

/**
 * The client `onRequest` hook: attach the edge-cache directive that matches the
 * request's identity. Anonymous GETs become edge-cacheable; anything carrying a
 * bearer, grant, or capability header, and every mutation, bypasses the cache
 * entirely. Starter job-detail reads intentionally use the capability to ask
 * Cavuno for a different Apply shape, so they must never share a URL-keyed
 * edge entry with legacy readers.
 */
export function applyReadCache(req: BoardRequest): BoardRequest {
  // SAFETY: BoardRequest.init is the fetch init object handed to the SDK hook;
  // WorkersRequestInit adds Cloudflare's `cf` cache controls used below.
  const init = req.init as WorkersRequestInit;
  const method = (init.method ?? 'GET').toUpperCase();
  // SAFETY: The SDK passes a Headers instance into this request hook; header
  // presence is the cache-safety boundary for viewer-specific reads.
  const headers = init.headers as Headers;
  const viewerSpecific =
    headers.has('authorization') ||
    headers.has('x-board-access') ||
    headers.has('x-cavuno-board-capabilities');

  // Feature-gate/kill-switch reads may explicitly require the latest value.
  // Never layer Cloudflare's shared cache back onto those requests.
  if (init.cache === 'no-store') {
    delete init.cf;
    return req;
  }

  export function applyReadCache(req: BoardRequest): BoardRequest {
  const init = req.init as WorkersRequestInit;
  const method = (init.method ?? 'GET').toUpperCase();
  const headers = init.headers as Headers;
  const viewerSpecific =
    headers.has('authorization') ||
    headers.has('x-board-access') ||
    headers.has('x-cavuno-board-capabilities');

  if (init.cache === 'no-store') {
    delete init.cf;
    return req;
  }

  if (method === 'GET' && !viewerSpecific) {
    // Respect an explicit board-global cache policy already attached;
    // otherwise apply the default short content TTL.
    if (!init.cf?.cacheEverything) {
      init.cf = {
        cacheEverything: true,
        cacheTtlByStatus: {
          '200-499': READ_CACHE_TTL.content,
          '500-599': -1,
        },
      };
    } else if (!init.cf.cacheTtlByStatus) {
      // Preserve an explicitly tagged cacheEverything request while ensuring
      // upstream 5xx responses are never retained by the edge cache.
      init.cf.cacheTtlByStatus = {
        '200-499': READ_CACHE_TTL.content,
        '500-599': -1,
      };
    }
  } else {
    init.cache = 'no-store';
  }

  return req;
}
