import { freemem, totalmem } from 'node:os';
import { setTimeout as delay } from 'node:timers/promises';

const MIB = 1024 * 1024;
/** What an analysis of a large mod usually grows to, whatever higher ceiling its heap has. */
const USUAL_WORKER_MIB = 3_072;
/** Left for the game and every other program after the worker took its memory. */
const RESERVE_MIB = 1_024;
/** Longest wait for memory. A computer that stays this full is always this full: start anyway. */
export const WORKER_MEMORY_WAIT_MS = 600_000;
const POLL_MS = 1_000;

/**
 * Free memory in MiB, or undefined where the system gives no usable number. macOS counts the file
 * cache as used, so its figure is near zero on a computer with plenty of memory.
 */
export function freeMemoryMiB(platform: NodeJS.Platform = process.platform): number | undefined {
  return platform === 'darwin' ? undefined : Math.floor(freemem() / MIB);
}

/** Free memory a new worker wants to see, at most a quarter of what the computer has. */
export function workerMemoryNeedMiB(
  heapLimitMiB: number,
  physicalBytes: number = totalmem(),
): number {
  return Math.min(
    Math.min(heapLimitMiB, USUAL_WORKER_MIB) + RESERVE_MIB,
    Math.floor(physicalBytes / MIB / 4),
  );
}

/** Whether an idle worker should give its memory back now instead of staying warm. */
export function idleWorkerShouldExit(
  free: number | undefined = freeMemoryMiB(),
  physicalBytes: number = totalmem(),
): boolean {
  return free !== undefined && free < workerMemoryNeedMiB(USUAL_WORKER_MIB, physicalBytes);
}

/**
 * Wait until a new worker finds enough free memory, so that it does not push a running game into
 * the page file. Returns false when the job is no longer wanted; true means start now.
 */
export async function waitForWorkerMemory(options: {
  needMiB: number;
  wanted: () => Promise<boolean>;
  free?: () => number | undefined;
  limitMs?: number;
  pollMs?: number;
}): Promise<boolean> {
  const { needMiB, wanted, free = freeMemoryMiB } = options;
  const until = Date.now() + (options.limitMs ?? WORKER_MEMORY_WAIT_MS);
  for (;;) {
    const now = free();
    if (now === undefined || now >= needMiB || Date.now() >= until) return true;
    await delay(options.pollMs ?? POLL_MS);
    if (!(await wanted())) return false;
  }
}
