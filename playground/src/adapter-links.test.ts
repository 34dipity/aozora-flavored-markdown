import { expect, it, vi } from 'vitest';

vi.mock('./examples', () => ({ loadExamples: () => [] }));

it('links to the pages of the current account', async () => {
  const { afmPlaygroundAdapter } = await import('./adapter');
  const { guide, product } = afmPlaygroundAdapter;

  expect([
    product.repositoryUrl,
    ...guide.sections.flatMap(({ href }) => href ?? []),
  ]).toEqual([
    'https://github.com/34dipity/aozora-flavored-markdown',
    'https://34dipity.github.io/aozora-notation-spec/',
  ]);
});
