import { Splash } from '@/features/common/Splash';

/** Entry and fallback route. `useStageRedirect` in the root layout moves on from here. */
export default function Index() {
  return <Splash />;
}
