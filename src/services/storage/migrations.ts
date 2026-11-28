import type { Migrations } from './createAppStorage';

/** MIGRATIONS[n] upgrades saved data from version n to n + 1. Never edit old steps. */
export const MIGRATIONS: Migrations = {
  // v1 -> v2: added the in-app notification inbox
  1: (data) => {
    if (typeof data !== 'object' || data === null)
      throw new Error('Invalid v1 data');
    return { ...(data as Record<string, unknown>), notifications: [] };
  },
};
