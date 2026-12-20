import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/ui/Header';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { useI18n } from '@/i18n';
import { isEmail } from '@/lib/validation';
import { authService } from '@/services/authService';

export function ForgotPasswordScreen() {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'invalid' | 'busy' | 'sent'>('idle');
  const send = async () => {
    if (!isEmail(email)) return setState('invalid');
    setState('busy');
    await authService.requestPasswordReset(email);
    setState('sent');
  };
  return (
    <Screen>
      <Header title={t('forgotTitle')} />
      <Text tone="muted">{t('forgotText')}</Text>
      <TextField label={t('email')} icon="mail" placeholder={t('emailPh')} value={email} onChangeText={setEmail}
        autoCapitalize="none" keyboardType="email-address" error={state === 'invalid' ? t('errEmail') : null} />
      <Button label={t('sendLink')} loading={state === 'busy'} onPress={send} />
      {state === 'sent' && (
        <Card>
          <Text variant="title3">{t('sentTitle')}</Text>
          <Text tone="muted">{t('sentText')}</Text>
        </Card>
      )}
    </Screen>
  );
}
