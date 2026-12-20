import { router, usePathname } from 'expo-router';
import { useEffect, useRef } from 'react';
import { useAppStore } from '@/stores/appStore';

/**
 * Sends the user to the right place when they sign in, finish onboarding or sign out,
 * and away from the entry route. Deep links to other routes are left alone.
 */
export function useStageRedirect(ready: boolean) {
  const signedIn = useAppStore((s) => !!s.session);
  const onboarded = useAppStore((s) => !!s.profile);
  const pathname = usePathname();
  const target = !signedIn ? '/welcome' : !onboarded ? '/onboarding' : '/today';
  const previous = useRef<string | null>(null);

  useEffect(() => {
    if (!ready) return;
    const changed = previous.current !== null && previous.current !== target;
    if (!changed && pathname !== '/') {
      previous.current = target;
      return;
    }
    // Deferred one tick: the route guards must update before the target exists.
    const id = setTimeout(() => {
      previous.current = target;
      router.replace(target);
    }, 0);
    return () => clearTimeout(id);
  }, [ready, target, pathname]);
}
