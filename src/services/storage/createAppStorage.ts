import { createDefaultData } from './defaults';
import { SCHEMA_VERSION, STORAGE_KEY, type AppData } from './schema';
import { parseAppData } from './validate';

/** The slice of AsyncStorage we use. Lets tests pass in a fake. */
export type KeyValueStore = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

export type LoadErrorReason =
  | 'read-failed'
  | 'backup-failed'
  | 'newer-version'
  | 'migration-failed';
export type LoadFailure = { reason: LoadErrorReason; message: string };

export type LoadResult =
  | { status: 'first-run'; data: AppData }
  | { status: 'ok'; data: AppData }
  | { status: 'recovered'; data: AppData; backupKey: string }
  | ({ status: 'error' } & LoadFailure);

/** MIGRATIONS[n] upgrades stored data from version n to n + 1. Empty while we are on version 1. */
export type Migrations = Record<number, (data: unknown) => unknown>;

type StoredEnvelope = { version: number; savedAt?: string; data: unknown };

function isEnvelope(v: unknown): v is StoredEnvelope {
  return (
    typeof v === 'object' &&
    v !== null &&
    'data' in v &&
    'version' in v &&
    Number.isInteger((v as { version: unknown }).version) &&
    (v as { version: number }).version >= 0
  );
}

const fail = (reason: LoadErrorReason, message: string): LoadResult => ({
  status: 'error',
  reason,
  message,
});

export function createAppStorage(
  store: KeyValueStore,
  options: { migrations?: Migrations; now?: () => number } = {},
) {
  const migrations = options.migrations ?? {};
  const now = options.now ?? Date.now;

  /** Keep the unreadable text, then start clean. If the backup cannot be written, we stop instead. */
  async function backupAndRestart(raw: string): Promise<LoadResult> {
    const backupKey = `${STORAGE_KEY}:corrupt:${now()}`;
    try {
      await store.setItem(backupKey, raw);
    } catch {
      return fail(
        'backup-failed',
        'Your saved data looks damaged and a backup copy could not be made. Nothing was changed.',
      );
    }
    return { status: 'recovered', data: createDefaultData(), backupKey };
  }

  async function loadAppData(): Promise<LoadResult> {
    let raw: string | null;
    try {
      raw = await store.getItem(STORAGE_KEY);
    } catch {
      return fail(
        'read-failed',
        'Your saved data could not be read. Nothing was changed.',
      );
    }

    if (raw === null) return { status: 'first-run', data: createDefaultData() };

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return backupAndRestart(raw);
    }
    if (!isEnvelope(parsed)) return backupAndRestart(raw);

    if (parsed.version > SCHEMA_VERSION) {
      return fail(
        'newer-version',
        'This data was saved by a newer version of the app. Update the app to open it. Nothing was changed.',
      );
    }

    let data: unknown = parsed.data;
    try {
      for (let v = parsed.version; v < SCHEMA_VERSION; v += 1) {
        const step = migrations[v];
        if (!step) {
          return fail(
            'migration-failed',
            'Your saved data needs an update this app cannot do. Nothing was changed.',
          );
        }
        data = step(data);
      }
    } catch {
      return fail(
        'migration-failed',
        'Your saved data could not be updated. Nothing was changed.',
      );
    }

    const valid = parseAppData(data);
    if (!valid) return backupAndRestart(raw);
    return { status: 'ok', data: valid };
  }

  /** Throws if the write fails, so the caller can show it and try again. */
  async function saveAppData(data: AppData): Promise<void> {
    const envelope = {
      version: SCHEMA_VERSION,
      savedAt: new Date(now()).toISOString(),
      data,
    };
    await store.setItem(STORAGE_KEY, JSON.stringify(envelope));
  }

  return { loadAppData, saveAppData };
}
