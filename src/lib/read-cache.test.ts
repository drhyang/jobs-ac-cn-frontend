import { describe, expect, it } from 'vitest';

import {
  READ_CACHE_TTL,
  applyReadCache,
  boardGlobalReadCache,
} from './read-cache';

import type { BoardRequest } from '@cavuno/board';

type CacheRequestInit = RequestInit & {
  cf?: {
    cacheEverything?: boolean;
    cacheTtlByStatus?: Record<string, number>;
  };
};

/**
 * The edge-cache policy is a SECURITY seam: a shared, URL-keyed Cloudflare
 * cache must only ever hold the anonymous public view, and an authed/grant
 * read (or any mutation) must never read OR write it.
 */
function req(
  method: string,
  headers: Record<string, string> = {},
  cf?: {
    cacheEverything?: boolean;
    cacheTtlByStatus?: Record<string, number>;
  },
): BoardRequest {
  const init: CacheRequestInit = {
    method,
    headers: new Headers(headers),
  };

  if (cf) init.cf = cf;

  return {
    url: 'https://api.example.test/v1/jobs',
    init,
  };
}

/**
 * Read back the Workers-augmented init the hook mutates in place.
 */
function init(r: BoardRequest) {
  return r.init as CacheRequestInit;
}

describe('applyReadCache — the anonymous/authed edge-cache split', () => {
  it('anonymous GET (no bearer, no grant) → cacheEverything with content TTL and no 5xx caching', () => {
    const r = applyReadCache(req('GET'));

    expect(init(r).cf).toEqual({
      cacheEverything: true,
      cacheTtlByStatus: {
        '200-499': READ_CACHE_TTL.content,
        '500-599': -1,
      },
    });

    expect(init(r).cache).toBeUndefined();
  });

  it('defaults the method to GET when the SDK omits it', () => {
    const r = applyReadCache({
      url: 'https://api.example.test/v1/jobs',
      init: {
        headers: new Headers(),
      },
    });

    expect(init(r).cf).toEqual({
      cacheEverything: true,
      cacheTtlByStatus: {
        '200-499': READ_CACHE_TTL.content,
        '500-599': -1,
      },
    });
  });

  it('preserves an explicit no-store freshness read without shared caching', () => {
    const request = req('GET');
    request.init.cache = 'no-store';

    const r = applyReadCache(request);

    expect(init(r).cache).toBe('no-store');
    expect(init(r).cf).toBeUndefined();
  });

  it('removes a pre-attached shared policy from a no-store freshness read', () => {
    const request = req(
      'GET',
      {},
      {
        cacheEverything: true,
        cacheTtlByStatus: {
          '200-499': READ_CACHE_TTL.boardGlobal,
          '500-599': -1,
        },
      },
    );

    request.init.cache = 'no-store';

    const r = applyReadCache(request);

    expect(init(r).cache).toBe('no-store');
    expect(init(r).cf).toBeUndefined();
  });

  it('GET carrying an Authorization bearer → cache no-store, never cacheable', () => {
    const r = applyReadCache(
      req('GET', { authorization: 'Bearer abc.def.ghi' }),
    );

    expect(init(r).cache).toBe('no-store');
    expect(init(r).cf).toBeUndefined();
  });

  it('GET carrying the X-Board-Access grant → cache no-store, never cacheable', () => {
    const r = applyReadCache(
      req('GET', { 'x-board-access': 'grant-token' }),
    );

    expect(init(r).cache).toBe('no-store');
    expect(init(r).cf).toBeUndefined();
  });

  it('bypasses the shared cache when the starter capability changes the body shape', () => {
    const r = applyReadCache(
      req('GET', {
        'x-cavuno-board-capabilities': 'apply-gateway-v1',
      }),
    );

    expect(init(r).cache).toBe('no-store');
    expect(init(r).cf).toBeUndefined();
  });

  it('treats identity headers case-insensitively', () => {
    const bearer = applyReadCache(
      req('GET', { Authorization: 'Bearer x' }),
    );

    expect(init(bearer).cache).toBe('no-store');

    const grant = applyReadCache(
      req('GET', { 'X-Board-Access': 'g' }),
    );

    expect(init(grant).cache).toBe('no-store');
  });

  it.each(['POST', 'PUT', 'PATCH', 'DELETE'])(
    'mutation %s → cache no-store even when anonymous',
    (method) => {
      const r = applyReadCache(req(method));

      expect(init(r).cache).toBe('no-store');
      expect(init(r).cf).toBeUndefined();
    },
  );

  it('lowercase method verbs are normalized before mutation check', () => {
    const r = applyReadCache(req('post'));

    expect(init(r).cache).toBe('no-store');
  });

  it('an authed mutation is still no-store', () => {
    const r = applyReadCache(
      req('POST', {
        authorization: 'Bearer abc',
      }),
    );

    expect(init(r).cache).toBe('no-store');
    expect(init(r).cf).toBeUndefined();
  });

  it('never caches upstream 5xx responses', () => {
    const r = applyReadCache(req('GET'));

    expect(init(r).cf?.cacheTtlByStatus?.['500-599']).toBe(-1);
  });
});

describe('boardGlobalReadCache — the opt-in longer TTL, only where tagged', () => {
  it('tags a board-global read with the longer TTL and blocks 5xx caching', () => {
    expect(boardGlobalReadCache()).toEqual({
      cf: {
        cacheEverything: true,
        cacheTtlByStatus: {
          '200-499': READ_CACHE_TTL.boardGlobal,
          '500-599': -1,
        },
      },
    });
  });

  it('an anonymous GET already tagged board-global keeps the longer TTL', () => {
    const r = applyReadCache(
      req(
        'GET',
        {},
        {
          cacheEverything: true,
          cacheTtlByStatus: {
            '200-499': READ_CACHE_TTL.boardGlobal,
            '500-599': -1,
          },
        },
      ),
    );

    expect(init(r).cf).toEqual({
      cacheEverything: true,
      cacheTtlByStatus: {
        '200-499': READ_CACHE_TTL.boardGlobal,
        '500-599': -1,
      },
    });
  });

  it('the board-global TTL does NOT survive an authed read', () => {
    const r = applyReadCache(
      req(
        'GET',
        { authorization: 'Bearer abc' },
        {
          cacheEverything: true,
          cacheTtlByStatus: {
            '200-499': READ_CACHE_TTL.boardGlobal,
            '500-599': -1,
          },
        },
      ),
    );

    expect(init(r).cache).toBe('no-store');
  });

  it('the two TTLs are distinct and positive', () => {
    expect(READ_CACHE_TTL.content).toBeGreaterThan(0);
    expect(READ_CACHE_TTL.boardGlobal).toBeGreaterThan(
      READ_CACHE_TTL.content,
    );
  });
});
