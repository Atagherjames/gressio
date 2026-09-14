import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import GressioLogo from '@/components/ui/GressioLogo';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useAuth, useGlobalAuthActions } from '@/hooks/ctx';
import { useLogin } from '@/hooks/useAuth';
import { loginSchema, LoginSchema } from '@/utils/schemas';
import { MaterialIcons } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';
import Svg, { Defs, Rect } from 'react-native-svg';
import Google from '../../assets/images/icons/google.svg';
import { ROUTES } from "../../constants/routes";

const { width } = Dimensions.get('window');

export default function Index() {
  const [showPassword, setShowPassword] = useState(false);

  const { setIsLoggedIn, isGoogleLoginInProgress, authError, setAuthError } = useAuth();
  const { signInWithGoogle, isGoogleLoading } = useGlobalAuthActions();
  const { mutate: login, isPending: isLoginPending } = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginSchema>({
    mode: 'onChange',
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const onSubmit = (data: LoginSchema) => {
    if (setAuthError) setAuthError(null);
    login({ identifier: data.identifier.trim(), password: data.password });
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <Spinner visible={isLoginPending || isGoogleLoading || isGoogleLoginInProgress} color={COLORS.primary} />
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
          <AppText style={styles.welcome}>LOGIN NOW</AppText>
        </View>

        <View style={styles.form}>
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

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomInput
                placeholder="PASSWORD"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                secureTextEntry={!showPassword}
                error={errors.password?.message}
                icon={
                  <MaterialIcons
                    name={showPassword ? 'visibility-off' : 'visibility'}
                    size={22}
                    color={COLORS.grey}
                  />
                }
                onIconPress={() => setShowPassword(show => !show)}
              />
            )}
          />

          {/* Forgot password */}
          <TouchableOpacity
            onPress={() => router.navigate(ROUTES.forgotPassword as any)}
            activeOpacity={0.7}
          >
            <AppText style={styles.forgotPassword}>Forgot Password?</AppText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, !isValid && { opacity: 0.5 }]}
            onPress={handleSubmit(onSubmit)}
            disabled={!isValid}
          >
            <AppText style={styles.buttonText}>LOGIN</AppText>
          </TouchableOpacity>

          <AppText style={styles.prompt}>
            {'dont have an account? '}
            <AppText
              style={styles.link}
              onPress={() => router.replace(ROUTES.signup)}
            >
              sign up.
            </AppText>
          </AppText>

          <View style={styles.separator} />

          <View style={styles.socialContainer}>
            <AppText style={styles.orText}>or sign in using</AppText>
            <View style={styles.socialIcons}>
              <TouchableOpacity
                style={styles.socialPillLeft}
                activeOpacity={0.8}
                onPress={() => signInWithGoogle()}
              >
                <Google width={36} height={20} />
              </TouchableOpacity>

              {/* RIGHT button: inner (left) flat, outer right rounded */}
              {/* <TouchableOpacity
                style={styles.socialPillRight}
                activeOpacity={0.8}
                onPress={() => {
                  // handle SheerID auth
                }}
              >
                <Icon2 width={36} height={20} />
              </TouchableOpacity> */}
            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.milky },
  header: {
    paddingTop: 60,
    paddingBottom: 80,
    alignItems: 'center',
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    overflow: 'hidden',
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
  logoImagetwo: {
    width: 181,
    height: 25,
    marginBottom: 10,
  },

  form: { padding: 20 },

  forgotPassword: {
    marginTop: 6,
    marginBottom: 14,
    alignSelf: 'flex-start',
    color: COLORS.red,
    fontFamily: FONTS.italic,
    fontSize: 13,
    fontWeight: '600',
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
  prompt: {
    textAlign: 'center',
    marginTop: 8,
    color: COLORS.textDark,
    fontSize: 14,
    fontFamily: FONTS.opensan,
  },
  link: {
    color: COLORS.red,
    fontWeight: 'bold',
    fontFamily: FONTS.opensan,
  },
  separator: {
    borderBottomWidth: 5,
    borderColor: COLORS.pureBlack,
    marginVertical: 12,
    marginHorizontal: 10,
  },
  socialContainer: { marginTop: 12, alignItems: 'center' },
  orText: {
    marginBottom: 8,
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 2,
  },

  socialPillLeft: {
    width: 57,
    height: 19,
    backgroundColor: COLORS.blueLighter,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    // borderTopRightRadius: 0,    
    // borderBottomRightRadius: 0, 
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    opacity: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialPillRight: {
    width: 57,
    height: 19,
    backgroundColor: COLORS.blueLighter,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    opacity: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
