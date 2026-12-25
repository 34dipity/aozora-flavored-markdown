import { readFile } from 'node:fs/promises';
import { expect, it } from 'vitest';

it('declares the address of the current account', async () => {
  const page = await readFile('index.html', 'utf8');

  expect(page.match(/https:\/\/[^"]+\/playground\//g)).toEqual([
    'https://34dipity.github.io/aozora-flavored-markdown/playground/',
    'https://34dipity.github.io/aozora-flavored-markdown/playground/',
  ]);
});
