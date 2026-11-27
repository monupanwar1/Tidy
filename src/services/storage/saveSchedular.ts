import type { AppData } from './schema';

/**
 * Batches rapid changes into one write, and lets the app flush immediately (for example
 * when it goes to the background). Plain TypeScript, so it can be tested without React.
 */
export function createSaveScheduler(
  save: (data: AppData) => Promise<void>,
  onResult: (ok: boolean) => void,
  delayMs = 300,
) {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let pending: AppData | null = null;
  let enabled = false;

  async function flush(): Promise<void> {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    if (!enabled || pending === null) return;

    const data = pending;
    pending = null;
    try {
      await save(data);
      onResult(true);
    } catch {
      if (pending === null) pending = data; // keep it so the next change or flush retries
      onResult(false);
    }
  }

  return {
    /** Only call after a safe load. Never enabled after a read error, so we cannot overwrite data. */
    enable() {
      enabled = true;
    },
    disable() {
      enabled = false;
      pending = null;
      if (timer) clearTimeout(timer);
      timer = null;
    },
    schedule(data: AppData) {
      if (!enabled) return;
      pending = data;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        void flush();
      }, delayMs);
    },
    flush,
  };
}
