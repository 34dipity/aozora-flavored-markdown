import { describe, expect, it } from 'vitest';

import {
  assertCanonicalRepository,
  normalizeRepository,
  UPSTREAM_REPOSITORY,
} from './vendor-repository';

describe('canonical playground UI repository identity', () => {
  it.each([
    'git@github.com:34dipity/aozora.git',
    'ssh://git@github.com/34dipity/aozora.git',
    'https://github.com/34dipity/aozora',
    'https://github.com/34dipity/aozora.git',
  ])('normalizes %s', (remote) => {
    expect(normalizeRepository(remote)).toBe(UPSTREAM_REPOSITORY);
    expect(() => assertCanonicalRepository(remote)).not.toThrow();
  });

  it('rejects a fork even when its package bytes happen to match', () => {
    expect(() =>
      assertCanonicalRepository('git@github.com:someone-else/aozora.git'),
    ).toThrow(`canonical playground-ui must come from ${UPSTREAM_REPOSITORY}`);
  });
});

it('names the upstream repository of the current account', () => {
  expect(UPSTREAM_REPOSITORY).toBe('https://github.com/34dipity/aozora');
});
