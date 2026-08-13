import { forgotPasswordRequest, resetPasswordRequest } from '@/api/routes/auth';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import GressioLogo from '@/components/ui/GressioLogo';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import * as Burnt from '@/utils/toast';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';
import Svg, { Defs, Rect } from 'react-native-svg';

export default function ForgotPasswordScreen() {
  const [step, setStep] = useState<'REQUEST_OTP' | 'RESET_PASSWORD'>('REQUEST_OTP');
  const [identifier, setIdentifier] = useState('');

  // 6-digit OTP input boxes state
  const [otpArray, setOtpArray] = useState<string[]>(['', '', '', '', '', '']);
  const [otp, setOtp] = useState('');
  const inputsRef = useRef<Array<TextInput | null>>([]);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Countdown timer state
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleRequestOtp = async () => {
    const input = identifier.trim();
    if (!input) {
      Burnt.toast({
        title: 'Validation Error',
        message: 'Please enter your registered email, matric number, or phone number.',
        preset: 'error',
        duration: 3,
      });
      return;
    }

    try {
      setLoading(true);
      const res = await forgotPasswordRequest({ identifier: input });
      Burnt.toast({
        title: 'Code Sent!',
        message: res.message || 'Check your student email for the password reset code.',
        preset: 'done',
        duration: 4,
      });
      setCountdown(60);
      setStep('RESET_PASSWORD');
      setTimeout(() => inputsRef.current[0]?.focus(), 300);
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Failed to send reset instructions.';
      Burnt.toast({
        title: 'Request Failed',
        message: msg,
        preset: 'error',
        duration: 4,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    const input = identifier.trim();
    if (!input || countdown > 0) return;

    try {
      setLoading(true);
      const res = await forgotPasswordRequest({ identifier: input });
      Burnt.toast({
        title: 'Code Resent!',
        message: res.message || 'A new verification code has been sent.',
        preset: 'done',
        duration: 4,
      });
      setCountdown(60);
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Failed to resend code.';
      Burnt.toast({
        title: 'Resend Failed',
        message: msg,
        preset: 'error',
        duration: 4,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (text: string, index: number) => {
    if (text.length > 1) {
      // Paste handling
      const chars = text.slice(0, 6).split('');
      const next = [...otpArray];
      chars.forEach((char, i) => {
        if (i < 6) next[i] = char;
      });
      setOtpArray(next);
      setOtp(next.join(''));
      inputsRef.current[Math.min(chars.length, 5)]?.focus();
      return;
    }

    const char = text.slice(-1);
    const next = [...otpArray];
    next[index] = char;
    setOtpArray(next);
    setOtp(next.join(''));

    if (char && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otpArray[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResetPassword = async () => {
    const input = identifier.trim();
    const tokenInput = otp.trim();
    if (!input || !tokenInput || !newPassword || !confirmPassword) {
      Burnt.toast({
        title: 'Validation Error',
        message: 'Please fill out all fields completely.',
        preset: 'error',
        duration: 3,
      });
      return;
    }

    if (tokenInput.length < 6) {
      Burnt.toast({
        title: 'Incomplete Code',
        message: 'Please enter the full 6-digit verification code.',
        preset: 'error',
        duration: 3,
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      Burnt.toast({
        title: 'Password Mismatch',
        message: 'Your new passwords do not match.',
        preset: 'error',
        duration: 3,
      });
      return;
    }

    try {
      setLoading(true);
      const res = await resetPasswordRequest({
        identifier: input,
        token: tokenInput,
        newPassword,
      });
      Burnt.toast({
        title: 'Password Reset!',
        message: res.message || 'Your password has been changed successfully.',
        preset: 'done',
        duration: 4,
      });
      router.replace('/login');
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Failed to reset password.';
      console.log(msg);
      Burnt.toast({
        title: 'Reset Failed',
        message: msg,
        preset: 'error',
        duration: 4,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <Spinner visible={loading} color={COLORS.primary} />
      <KeyboardAwareScrollView
        bottomOffset={20}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={[StyleSheet.absoluteFill, { borderBottomLeftRadius: 60, borderBottomRightRadius: 60, overflow: 'hidden' }]}>
            <Svg width="100%" height="100%" preserveAspectRatio="none">
              <Defs>
                <SharedGradient id="heroGrad" />
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" fill="url(#heroGrad)" />
            </Svg>
          </View>
          <GressioLogo style={{ marginTop: 20 }} />
          <AppText style={styles.slogan}>Every step for progress</AppText>
          <AppText style={styles.welcome}>
            {step === 'REQUEST_OTP' ? 'RECOVER ACCOUNT' : 'RESET PASSWORD'}
          </AppText>
        </View>

        <View style={styles.form}>
          {step === 'REQUEST_OTP' ? (
            <>
              <AppText style={styles.subtitle}>
                Enter your student Email, Matriculation Number, or Phone Number to receive a 6-digit verification code.
              </AppText>

              <CustomInput
                placeholder="EMAIL/MAT.NO/PHONE NO."
                value={identifier}
                onChangeText={setIdentifier}
                icon={<MaterialIcons name="person" size={22} color={COLORS.grey} />}
              />

              <TouchableOpacity style={styles.button} onPress={handleRequestOtp}>
                <AppText style={styles.buttonText}>SEND RESET CODE</AppText>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <AppText style={styles.subtitle}>
                We dispatched a code to your registered email. Enter the 6-digit OTP code below and choose your new password.
              </AppText>

              <CustomInput
                placeholder="EMAIL/MAT.NO/PHONE NO."
                value={identifier}
                onChangeText={setIdentifier}
                icon={<MaterialIcons name="person" size={22} color={COLORS.grey} />}
              />

              <AppText style={styles.otpLabel}>ENTER 6-DIGIT VERIFICATION CODE</AppText>
              <View style={styles.otpContainer}>
                {otpArray.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={(el) => {
                      inputsRef.current[index] = el;
                    }}
                    style={styles.otpBox}
                    value={digit}
                    onChangeText={(text) => handleOtpChange(text, index)}
                    onKeyPress={(e) => handleOtpKeyPress(e, index)}
                    keyboardType="number-pad"
                    maxLength={6}
                    selectTextOnFocus
                  />
                ))}
              </View>

              {countdown > 0 ? (
                <View style={styles.timerContainer}>
                  <AppText style={styles.timerText}>
                    Resend code in{' '}
                    <AppText style={styles.timerCount}>
                      0:{countdown < 10 ? `0${countdown}` : countdown}s
                    </AppText>
                  </AppText>
                </View>
              ) : (
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={handleResendOtp}
                  disabled={loading}
                  style={styles.resendContainer}
                >
                  <AppText style={styles.resendText}>
                    Didn't receive the code?{' '}
                    <AppText style={styles.resendLink}>Resend Code</AppText>
                  </AppText>
                </TouchableOpacity>
              )}

              <CustomInput
                placeholder="NEW PASSWORD"
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry={!showPassword}
                icon={
                  <MaterialIcons
                    name={showPassword ? 'visibility-off' : 'visibility'}
                    size={22}
                    color={COLORS.grey}
                  />
                }
                onIconPress={() => setShowPassword((s) => !s)}
              />

              <CustomInput
                placeholder="CONFIRM NEW PASSWORD"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showPassword}
                icon={
                  <MaterialIcons
                    name={showPassword ? 'visibility-off' : 'visibility'}
                    size={22}
                    color={COLORS.grey}
                  />
                }
                onIconPress={() => setShowPassword((s) => !s)}
              />

              <TouchableOpacity style={styles.button} onPress={handleResetPassword}>
                <AppText style={styles.buttonText}>RESET PASSWORD</AppText>
              </TouchableOpacity>
            </>
          )}

          <TouchableOpacity
            style={styles.backToLogin}
            onPress={() => router.replace('/login')}
          >
            <AppText style={styles.backText}>Back to Login</AppText>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 60,
    paddingBottom: 60,
    alignItems: 'center',
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    overflow: 'hidden',
  },
  slogan: {
    color: '#fff',
    fontSize: 12,
    fontFamily: FONTS.italic,
    marginTop: 8,
  },
  logoImage: {
    width: 37,
    height: 40,
    marginBottom: 10,
  },
  logoImagetwo: {
    width: 181,
    height: 25,
    marginBottom: 10,
  },
  welcome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
    transform: [{ translateY: 25 }],
    fontFamily: FONTS.italic,
    letterSpacing: 0.5,
  },
  form: {
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 40,
  },
  subtitle: {
    textAlign: 'center',
    color: '#4A5568',
    fontSize: 14,
    fontFamily: FONTS.opensan,
    marginBottom: 20,
    lineHeight: 20,
  },
  otpLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4A5568',
    fontFamily: FONTS.opensan,
    marginBottom: 8,
    marginTop: 4,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  otpBox: {
    width: 48,
    height: 52,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  timerText: {
    fontSize: 13,
    color: '#64748B',
    fontFamily: FONTS.opensan,
  },
  timerCount: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  resendContainer: {
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 4,
  },
  resendText: {
    fontSize: 13,
    color: '#64748B',
    fontFamily: FONTS.opensan,
  },
  resendLink: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 16,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: FONTS.opensan,
  },
  backToLogin: {
    alignItems: 'center',
    marginTop: 16,
  },
  backText: {
    color: '#E8083E',
    fontWeight: 'bold',
    fontSize: 15,
    fontFamily: FONTS.opensan,
  },
});
