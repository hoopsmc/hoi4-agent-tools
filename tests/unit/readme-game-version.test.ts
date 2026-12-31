import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import { CHECKED_HOI4_VERSION } from '../../src/hoi4_agent_tools/version.js';

describe('README', () => {
  it('names the game build the release was checked against', async () => {
    const readme = await readFile(new URL('../../README.md', import.meta.url), 'utf8');
    expect(readme).toContain(`Checked against HOI4 ${CHECKED_HOI4_VERSION}.`);
  });
});
