import { resetPasswordRequest } from '@/api/routes/auth';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import GressioLogo from '@/components/ui/GressioLogo';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { resetPasswordSchema, ResetPasswordSchema } from '@/utils/schemas';
import * as Burnt from '@/utils/toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';
import Svg, { Defs, Rect } from 'react-native-svg';

export default function Index() {
  const router = useRouter();
  const { identifier, otp } = useLocalSearchParams<{ identifier: string; otp: string }>();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ResetPasswordSchema>({
    mode: 'onChange',
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: ResetPasswordSchema) => {
    try {
      setLoading(true);
      const res = await resetPasswordRequest({ identifier: identifier as string, token: otp as string, newPassword: data.newPassword });
      Burnt.toast({ title: 'Password Reset!', message: res.message || 'Your password has been changed successfully.', preset: 'done', duration: 4 });
      router.replace('/(auth)/login' as any);
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Failed to reset password.';
      Burnt.toast({ title: 'Reset Failed', message: msg, preset: 'error', duration: 4 });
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
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()} activeOpacity={0.8}>
            <Ionicons name="chevron-back" size={20} color={COLORS.primary} />
          </TouchableOpacity>
          <GressioLogo style={{ marginTop: 20 }} />
          <AppText style={styles.slogan}>Every step for progress</AppText>
          <AppText style={styles.welcome}>RESET PASSWORD</AppText>
        </View>

        <View style={styles.form}>
          <AppText style={styles.subtitle}>Choose a new password for your account.</AppText>

          <Controller
            control={control}
            name="newPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomInput
                placeholder="NEW PASSWORD"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                secureTextEntry={!showPassword}
                error={errors.newPassword?.message}
                icon={<MaterialIcons name={showPassword ? 'visibility-off' : 'visibility'} size={22} color={COLORS.grey} />}
                onIconPress={() => setShowPassword(!showPassword)}
              />
            )}
          />

          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomInput
                placeholder="CONFIRM NEW PASSWORD"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                secureTextEntry={!showPassword}
                error={errors.confirmPassword?.message}
                icon={<MaterialIcons name={showPassword ? 'visibility-off' : 'visibility'} size={22} color={COLORS.grey} />}
                onIconPress={() => setShowPassword(!showPassword)}
              />
            )}
          />

          <TouchableOpacity 
            style={[styles.button, !isValid && { opacity: 0.5 }]} 
            onPress={handleSubmit(onSubmit)}
            disabled={!isValid}
          >
            <AppText style={styles.buttonText}>UPDATE PASSWORD</AppText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.backToLogin} onPress={() => router.replace('/(auth)/login' as any)}>
            <AppText style={styles.backText}>Cancel</AppText>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 60, paddingBottom: 60, alignItems: 'center', borderBottomLeftRadius: 60, borderBottomRightRadius: 60, overflow: 'hidden', position: 'relative' },
  backButton: { position: 'absolute', top: 55, left: 20, width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.white, alignItems: "center", justifyContent: "center", zIndex: 10 },
  slogan: { color: '#fff', fontSize: 12, fontFamily: FONTS.italic, marginTop: 8 },
  welcome: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginTop: 10, fontFamily: FONTS.italic, letterSpacing: 0.5 },
  form: { paddingHorizontal: 24, paddingTop: 30, paddingBottom: 40 },
  subtitle: { textAlign: 'center', color: '#4A5568', fontSize: 14, fontFamily: FONTS.opensan, marginBottom: 20, lineHeight: 20 },
  button: { backgroundColor: COLORS.primary, borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginTop: 10, marginBottom: 16 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16, fontFamily: FONTS.opensan },
  backToLogin: { alignItems: 'center', marginTop: 16 },
  backText: { color: '#E8083E', fontWeight: 'bold', fontSize: 15, fontFamily: FONTS.opensan },
});
