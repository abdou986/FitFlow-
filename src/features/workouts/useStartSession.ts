import { router } from 'expo-router';
import { useState } from 'react';
import { useAppStore } from '@/stores/appStore';
import type { SessionTemplate } from '@/types/activity';

/** Asks before overwriting an unfinished session. */
export function useStartSession(programId: string, session: SessionTemplate | undefined) {
  const [confirm, setConfirm] = useState(false);
  const replace = () => {
    setConfirm(false);
    if (!session) return;
    useAppStore.getState().startWorkout(programId, session);
    router.push('/workout/active');
  };
  const start = () => (useAppStore.getState().active ? setConfirm(true) : replace());
  return { start, confirm, replace, cancel: () => setConfirm(false) };
}
