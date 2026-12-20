import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Banner } from '@/components/ui/Feedback';
import { Header } from '@/components/ui/Header';
import { Dialog } from '@/components/ui/Overlays';
import { Screen } from '@/components/ui/Screen';
import { SelectCard } from '@/components/ui/SelectCard';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { useI18n, type Key } from '@/i18n';
import { isEmail, MIN_PASSWORD } from '@/lib/validation';
import { authService } from '@/services/authService';
import { useAppStore } from '@/stores/appStore';
import type { Session } from '@/types';

type Errors = Partial<Record<'email' | 'password' | 'confirm' | 'terms' | 'form', Key>>;

export function AuthForm({ mode }: { mode: 'signup' | 'login' }) {
  const { t } = useI18n();
  const signup = mode === 'signup';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [terms, setTerms] = useState(false);
  const [notice, setNotice] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const err = (k: keyof Errors) => (errors[k] ? t(errors[k]) : null);

  // The root guard moves to onboarding or the tabs once a session exists.
  const run = async (action: () => Promise<Session>) => {
    setBusy(true);
    try {
      const session = await action();
      const store = useAppStore.getState();
      store.signedIn(session);
      if (signup) store.setConsents({ termsAcceptedAt: new Date().toISOString() });
    } catch {
      setErrors({ form: 'errCredentials' });
      setBusy(false);
    }
  };

  const submit = () => {
    const next: Errors = {};
    if (!isEmail(email)) next.email = 'errEmail';
    if (password.length < MIN_PASSWORD) next.password = 'errPassword';
    if (signup && password !== confirm) next.confirm = 'errConfirm';
    if (signup && !terms) next.terms = 'errTerms';
    setErrors(next);
    if (Object.keys(next).length === 0) void run(() => authService[signup ? 'signUp' : 'signIn'](email, password));
  };

  const social = (provider: 'google' | 'apple') => {
    if (signup && !terms) return setErrors({ terms: 'errTerms' });
    void run(() => authService.signInWithProvider(provider));
  };

  return (
    <Screen>
      <Header title="" />
      <Text variant="title1" accessibilityRole="header">{t(signup ? 'signupTitle' : 'loginTitle')}</Text>
      <Text tone="muted">{t(signup ? 'signupSub' : 'loginSub')}</Text>
      {errors.form && <Banner icon="lock" text={t(errors.form)} />}
      <TextField label={t('email')} icon="mail" placeholder={t('emailPh')} value={email} onChangeText={setEmail}
        error={err('email')} autoCapitalize="none" autoComplete="email" keyboardType="email-address" />
      <TextField label={t('password')} icon="lock" placeholder={t('passwordPh')} value={password} onChangeText={setPassword}
        error={err('password')} secureTextEntry autoCapitalize="none" />
      {signup && (
        <>
          <TextField label={t('confirmPassword')} icon="lock" value={confirm} onChangeText={setConfirm} error={err('confirm')} secureTextEntry autoCapitalize="none" />
          <SelectCard checkbox title={t('acceptTerms')} selected={terms} onPress={() => setTerms(!terms)} />
          {errors.terms && <Text variant="caption" tone="danger">⚠ {t(errors.terms)}</Text>}
          <Button variant="ghost" label={t('readPrivacy')} onPress={() => setNotice(true)} />
        </>
      )}
      {!signup && <Button variant="ghost" label={t('forgot')} onPress={() => router.push('/forgot-password')} />}
      <Button label={t(signup ? 'createAccount' : 'signIn')} loading={busy} onPress={submit} />
      <Text variant="caption" tone="muted" center>— {t('or')} —</Text>
      <View style={{ gap: 10 }}>
        <Button variant="secondary" label={t('google')} disabled={busy} onPress={() => social('google')} />
        <Button variant="secondary" icon="apple" label={t('apple')} disabled={busy} onPress={() => social('apple')} />
        <Text variant="caption" tone="muted" center>{t('demo')}</Text>
      </View>
      <Button variant="ghost" label={t(signup ? 'haveAccount' : 'noAccount')} onPress={() => router.replace(signup ? '/login' : '/signup')} />
      <Dialog visible={notice} title={t('privacy')} confirmLabel={t('close')} onConfirm={() => setNotice(false)}>
        <Text tone="muted">{t('privacyNotice')}</Text>
      </Dialog>
    </Screen>
  );
}
