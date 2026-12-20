import type { SyncOp } from '@/types';

export interface MealSyncGateway {
  /** Must be idempotent on `opId`. Resolves once the operation is confirmed. */
  push(op: SyncOp): Promise<void>;
}

export const mockMealSync: MealSyncGateway = {
  async push() { await new Promise((r) => setTimeout(r, 150)); },
};
