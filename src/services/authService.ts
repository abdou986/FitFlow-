import type { Session } from '@/types';

export interface AuthService {
  signIn(email: string, password: string): Promise<Session>;
  signUp(email: string, password: string): Promise<Session>;
  signInWithProvider(provider: 'google' | 'apple'): Promise<Session>;
  requestPasswordReset(email: string): Promise<void>;
}

const wait = () => new Promise<void>((r) => setTimeout(r, 500));
const session = (email: string): Session => ({ email: email.trim().toLowerCase() });

/** Mock: no network, and the password is never stored. */
export const authService: AuthService = {
  async signIn(email, password) {
    await wait();
    // Use "erreur123" to preview the wrong-credentials state.
    if (password === 'erreur123') throw new Error('invalid-credentials');
    return session(email);
  },
  async signUp(email) { await wait(); return session(email); },
  async signInWithProvider(provider) { await wait(); return session(`demo.${provider}@example.com`); },
  async requestPasswordReset() { await wait(); },
};
