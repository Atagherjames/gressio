import { forgotPasswordRequest } from '@/api/routes/auth';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import GressioLogo from '@/components/ui/GressioLogo';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { forgotPasswordSchema, ForgotPasswordSchema } from '@/utils/schemas';
import * as Burnt from '@/utils/toast';
import { MaterialIcons } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';
import Svg, { Defs, Rect } from 'react-native-svg';

export default function Index() {
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ForgotPasswordSchema>({
    mode: 'onChange',
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      identifier: '',
    },
  });

  const onSubmit = async (data: ForgotPasswordSchema) => {
    try {
      setLoading(true);
      const res = await forgotPasswordRequest({ identifier: data.identifier.trim() });
      Burnt.toast({ title: 'Code Sent!', message: res.message || 'Check your contact for the password reset code.', preset: 'done', duration: 4 });
      router.replace({ pathname: '/(auth)/verify-otp' as any, params: { flow: 'forgot-password', identifier: data.identifier.trim() } });
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Failed to send reset instructions.';
      Burnt.toast({ title: 'Request Failed', message: msg, preset: 'error', duration: 4 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <Spinner visible={loading} color={COLORS.primary} />
      <KeyboardAwareScrollView bottomOffset={20} contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={[StyleSheet.absoluteFill, { borderBottomLeftRadius: 60, borderBottomRightRadius: 60, overflow: 'hidden' }]}>
            <Svg width="100%" height="100%" preserveAspectRatio="none"><Defs><SharedGradient id="heroGrad" /></Defs><Rect x="0" y="0" width="100%" height="100%" fill="url(#heroGrad)" /></Svg>
          </View>
          <GressioLogo style={{ marginTop: 20 }} />
          <AppText style={styles.slogan}>Every step for progress</AppText>
          <AppText style={styles.welcome}>RECOVER ACCOUNT</AppText>
        </View>

        <View style={styles.form}>
          <AppText style={styles.subtitle}>Enter your Email or Phone Number to receive a 6-digit verification code.</AppText>
          <Controller
            control={control}
            name="identifier"
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomInput
                placeholder="EMAIL/PHONE NO."
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                icon={<MaterialIcons name="person" size={22} color={COLORS.grey} />}
                error={errors.identifier?.message}
              />
            )}
          />
          <TouchableOpacity
            style={[styles.button, !isValid && { opacity: 0.5 }]}
            onPress={handleSubmit(onSubmit)}
            disabled={!isValid}
          >
            <AppText style={styles.buttonText}>SEND RESET CODE</AppText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.backToLogin} onPress={() => router.replace('/(auth)/login' as any)}>
            <AppText style={styles.backText}>Back to Login</AppText>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 60, paddingBottom: 60, alignItems: 'center', borderBottomLeftRadius: 60, borderBottomRightRadius: 60, overflow: 'hidden', position: 'relative' },
  slogan: { color: COLORS.white, fontSize: 12, fontFamily: FONTS.italic, marginTop: 8 },
  welcome: { fontSize: 16, fontWeight: 'bold', color: COLORS.white, marginTop: 10, fontFamily: FONTS.italic, letterSpacing: 0.5 },
  form: { paddingHorizontal: 24, paddingTop: 30, paddingBottom: 40 },
  subtitle: { textAlign: 'center', color: COLORS.textBody, fontSize: 14, fontFamily: FONTS.opensan, marginBottom: 20, lineHeight: 20 },
  button: { backgroundColor: COLORS.primary, borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginTop: 10, marginBottom: 16 },
  buttonText: { color: COLORS.white, fontWeight: 'bold', fontSize: 16, fontFamily: FONTS.opensan },
  backToLogin: { alignItems: 'center', marginTop: 16 },
  backText: { color: COLORS.red, fontWeight: 'bold', fontSize: 15, fontFamily: FONTS.opensan },
});
