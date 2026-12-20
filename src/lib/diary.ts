import type { MealEntry, SyncOp } from '@/types';

export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

/** One pending operation per entry: replaying the queue cannot duplicate a row. */
export function enqueue(queue: readonly SyncOp[], op: SyncOp): SyncOp[] {
  const id = op.kind === 'delete' ? op.entryId : op.entry.id;
  const previous = queue.find((q) => (q.kind === 'delete' ? q.entryId : q.entry.id) === id);
  const rest = queue.filter((q) => q !== previous);
  if (previous?.kind === 'create') {
    // Deleting a never-synced entry cancels it; editing it keeps it a "create".
    return op.kind === 'delete' ? rest : [...rest, { ...previous, entry: op.entry }];
  }
  return [...rest, op];
}

export const isPending = (queue: readonly SyncOp[], entry: MealEntry) =>
  queue.some((q) => q.kind !== 'delete' && q.entry.id === entry.id);
