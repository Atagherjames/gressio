import { forgotPasswordRequest } from '@/api/routes/auth';
import ScreenWrapper from "@/components/ScreenWrapper";
import AppText from "@/components/ui/AppText";
import GressioLogo from "@/components/ui/GressioLogo";
import SharedGradient from "@/components/ui/SharedGradient";
import COLORS from "@/constants/colors";
import { FONTS } from "@/constants/font";
import { useRequestVerificationOtp, useVerifyAccount, useVerifyResetOtp } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/auth";
import * as Burnt from '@/utils/toast';
import Ionicons from "@expo/vector-icons/Ionicons";
import { CommonActions } from "@react-navigation/native";
import * as Haptics from 'expo-haptics';
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Dimensions, Keyboard, StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import Spinner from "react-native-loading-spinner-overlay";
import Svg, { Defs, Rect } from "react-native-svg";

const { width } = Dimensions.get("window");

export default function Index() {
  const router = useRouter();
  const navigation = useNavigation();
  const { flow, identifier: paramIdentifier, autoRequest } = useLocalSearchParams<{ flow: string; identifier: string; autoRequest?: string }>();

  const storeIdentifier = useAuthStore((state: any) => state.signupDraft?.email || state.signupDraft?.identifier);
  const identifier = paramIdentifier || storeIdentifier;

  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isResendingReset, setIsResendingReset] = useState(false);
  const [hasError, setHasError] = useState(false);

  const inputs = useRef<Array<TextInput | null>>([]);

  const { mutate: verifyAccount, isPending: isVerifyingAccount } = useVerifyAccount();
  const { mutate: requestOtp, isPending: isRequestingOtp } = useRequestVerificationOtp();
  const { mutate: verifyResetOtp, isPending: isVerifyingReset } = useVerifyResetOtp();

  const isVerifying = isVerifyingAccount || isVerifyingReset;
  const isComplete = code.every((d) => d !== "");

  useEffect(() => {
    let interval: any;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer]);

  useEffect(() => {
    if (autoRequest === 'false') {
      setCanResend(false);
      setTimer(60);
    } else if (identifier && flow !== 'forgot-password') {
      handleRequestOtp();
    }
  }, []);

  const handleRequestOtp = async () => {
    if (!identifier) return;

    setCode(["", "", "", "", "", ""]);
    setHasError(false);
    inputs.current[0]?.focus();

    if (flow === 'forgot-password') {
      try {
        setIsResendingReset(true);
        const res = await forgotPasswordRequest({ identifier });
        Burnt.toast({ title: 'Code Sent!', message: res.message || 'Check your contact for the password reset code.', preset: 'done', duration: 4 });
        setCanResend(false);
        setTimer(60);
      } catch (err: any) {
        const msg = err?.response?.data?.message || err?.message || 'Failed to send reset instructions.';
        Burnt.toast({ title: 'Request Failed', message: msg, preset: 'error', duration: 4 });
      } finally {
        setIsResendingReset(false);
      }
    } else {
      setCanResend(false);
      setTimer(60);
      requestOtp({ identifier });
    }
  };

  const handleVerification = (otp?: string) => {
    const finalOtp = otp || code.join("");
    if (!identifier || finalOtp.length < 6) return;

    if (flow === 'forgot-password') {
      setHasError(false);
      verifyResetOtp(
        { identifier, otp: finalOtp },
        {
          onSuccess: () => {
            router.replace({ pathname: "/(auth)/reset-password" as any, params: { identifier, otp: finalOtp } });
          },
          onError: (error: any) => {
            setHasError(true);
            const message = error?.response?.data?.message ?? error?.message ?? 'Invalid OTP.';
            Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          }
        }
      );
    } else {
      setHasError(false);
      verifyAccount(
        { identifier, otp: finalOtp },
        {
          onSuccess: () => {
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: "(auth)/login" }],
              })
            );
          },
          onError: () => {
            setHasError(true);
          }
        }
      );
    }
  };

  const handleChange = (value: string, index: number) => {
    setHasError(false);
    const cleanValue = value.replace(/[^0-9]/g, "");

    if (value !== "" && cleanValue === "") return;

    const newCode = [...code];
    newCode[index] = cleanValue.slice(-1);
    setCode(newCode);

    if (cleanValue && index < inputs.current.length - 1) {
      inputs.current[index + 1]?.focus();
    }

    const isComplete = newCode.every((d) => d !== "");
    if (isComplete) {
      Keyboard.dismiss();
    }
  };

  const handleKeyPress = (index: number) => (e: any) => {
    if (e.nativeEvent.key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const goBack = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "(auth)/login" }],
      })
    );
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <Spinner
        visible={isVerifying || isRequestingOtp || isResendingReset}
        color={COLORS.primary}
      />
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

          <TouchableOpacity
            style={styles.backButton}
            onPress={goBack}
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-back" size={20} color={COLORS.white} />
          </TouchableOpacity>

          <GressioLogo style={{ marginTop: 20 }} />
          <AppText style={styles.slogan}>Every step for progress</AppText>
          <AppText style={styles.welcome}>ACCOUNT VERIFICATION</AppText>
        </View>

        <View style={styles.form}>
          <AppText style={styles.subtitle}>
            {flow === 'forgot-password'
              ? `We've sent an OTP to \n`
              : `We've sent an OTP to `}
            <AppText style={styles.highlight}>{identifier || "your contact"}</AppText>
            {flow === 'forgot-password'
              ? ` for password recovery.`
              : ` for your account verification.`}
          </AppText>

          <View style={styles.otpRow}>
            {code.map((digit, idx) => (
              <TextInput
                key={idx}
                ref={(ref) => {
                  inputs.current[idx] = ref;
                }}
                value={digit}
                onChangeText={(val) => handleChange(val, idx)}
                onKeyPress={handleKeyPress(idx)}
                keyboardType="number-pad"
                maxLength={1}
                style={[styles.otpInput, hasError && { borderColor: COLORS.red, borderWidth: 2 }]}
                textAlign="center"
              />
            ))}
          </View>

          <TouchableOpacity
            style={[styles.button, !isComplete && { opacity: 0.6 }]}
            onPress={() => handleVerification()}
            disabled={!isComplete || isVerifying}
          >
            <AppText style={styles.buttonText}>VERIFY ACCOUNT</AppText>
          </TouchableOpacity>

          <View style={styles.resendContainer}>
            <AppText style={styles.resendLabel}>Didn't receive a code?</AppText>
            <TouchableOpacity onPress={handleRequestOtp} disabled={!canResend}>
              <AppText
                style={[
                  styles.resendLink,
                  !canResend && { color: COLORS.grey, opacity: 0.8 },
                ]}
              >
                {canResend ? "Resend code" : `Resend code (${timer}s)`}
              </AppText>
            </TouchableOpacity>
          </View>

        </View>
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
}

const BOX_SIZE = (width - 80) / 6;

const styles = StyleSheet.create({
  header: {
    paddingTop: 60,
    paddingBottom: 80,
    alignItems: 'center',
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    overflow: 'hidden',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 10,
    left: 20,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  slogan: {
    color: COLORS.white,
    fontSize: 12,
    fontFamily: FONTS.italic,
    marginTop: 8,
  },
  welcome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: 10,
    fontFamily: FONTS.opensan,
  },

  form: {
    padding: 20,
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textDark,
    textAlign: 'center',
    fontFamily: FONTS.opensan,
    marginBottom: 32,
    lineHeight: 22,
  },
  highlight: {
    fontFamily: FONTS.opensan,
    fontWeight: 'bold',
    color: COLORS.primary,
  },

  otpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  otpInput: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: COLORS.greyLight,
    backgroundColor: COLORS.white,
    fontSize: 22,
    fontFamily: FONTS.opensan,
    fontWeight: '600',
    color: COLORS.textDark,
    textAlign: "center",
  },

  resendContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  resendLabel: {
    fontSize: 13,
    color: COLORS.textDark,
    fontFamily: FONTS.opensan,
    marginBottom: 6,
  },
  resendLink: {
    fontSize: 14,
    color: COLORS.red,
    fontFamily: FONTS.opensan,
    fontWeight: "bold",
  },

  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: FONTS.opensan,
  },
});