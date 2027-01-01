import { describe, expect, it } from 'vitest';
import {
  freeMemoryMiB,
  idleWorkerShouldExit,
  waitForWorkerMemory,
  workerMemoryNeedMiB,
} from '../../src/hoi4_agent_tools/core/worker-memory.js';

const GIB = 1024 ** 3;

describe('memory for job workers', () => {
  it('asks for the usual size plus a reserve, at most a quarter of the computer', () => {
    expect(workerMemoryNeedMiB(8_192, 32 * GIB)).toBe(4_096);
    expect(workerMemoryNeedMiB(2_048, 32 * GIB)).toBe(3_072);
    expect(workerMemoryNeedMiB(2_048, 8 * GIB)).toBe(2_048);
  });

  it('lets an idle worker exit only when memory is short and known', () => {
    expect(idleWorkerShouldExit(3_000, 32 * GIB)).toBe(true);
    expect(idleWorkerShouldExit(6_000, 32 * GIB)).toBe(false);
    expect(idleWorkerShouldExit(undefined, 32 * GIB)).toBe(false);
    expect(freeMemoryMiB('darwin')).toBeUndefined();
  });

  it('starts once memory is free, after the limit, and never for a job nobody wants', async () => {
    const readings = [1_000, 2_000, 5_000];
    const wanted = () => Promise.resolve(true);
    const options = { needMiB: 4_096, pollMs: 1 };
    await expect(
      waitForWorkerMemory({ ...options, wanted, free: () => readings.shift() }),
    ).resolves.toBe(true);
    expect(readings).toEqual([]);
    await expect(
      waitForWorkerMemory({ ...options, wanted, free: () => 1_000, limitMs: 20 }),
    ).resolves.toBe(true);
    await expect(
      waitForWorkerMemory({
        ...options,
        wanted: () => Promise.resolve(false),
        free: () => 1_000,
      }),
    ).resolves.toBe(false);
  });
});
