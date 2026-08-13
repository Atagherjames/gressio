import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import GressioLogo from '@/components/ui/GressioLogo';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useAuth, useGlobalAuthActions } from '@/hooks/ctx';
import { useLogin } from '@/hooks/useAuth';
import * as Burnt from '@/utils/toast';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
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
import Icon2 from '../../assets/images/icons/icon2.svg';
import { ROUTES } from "../../constants/routes";

const { width } = Dimensions.get('window');

export default function Login() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { setIsLoggedIn, isGoogleLoginInProgress, authError, setAuthError } = useAuth();
  const { signInWithGoogle, isGoogleLoading } = useGlobalAuthActions();
  const { mutate: login, isPending: isLoginPending } = useLogin();

  const handleLogin = async () => {
    const emailInput = identifier.trim();
    if (!emailInput || !password) {
      Burnt.toast({
        title: 'Validation Error',
        message: 'Please enter both identifier/email and password.',
        preset: 'error',
        duration: 3,
      });
      return;
    }
    if (setAuthError) setAuthError(null);

    login({ identifier: emailInput, password });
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
          <CustomInput
            placeholder="EMAIL/MAT.NO/PHONE NO."
            value={identifier}
            onChangeText={setIdentifier}
            icon={<MaterialIcons name="person" size={22} color={COLORS.grey} />}
          />
          <CustomInput
            placeholder="PASSWORD"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            icon={
              <MaterialIcons
                name={showPassword ? 'visibility-off' : 'visibility'}
                size={22}
                color={COLORS.grey}
              />
            }
            onIconPress={() => setShowPassword(show => !show)}
          />

          {/* Forgot password */}
          <TouchableOpacity
            onPress={() => router.push(ROUTES.forgotPassword as any)}
            activeOpacity={0.7}
          >
            <AppText style={styles.forgotPassword}>Forgot Password?</AppText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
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
            <AppText style={styles.orText}>or sign up using</AppText>
            <View style={styles.socialIcons}>
              {/* LEFT button: outer left rounded, inner (right) flat */}
              <TouchableOpacity
                style={styles.socialPillLeft}
                activeOpacity={0.8}
                onPress={() => signInWithGoogle()}
              >
                <Google width={36} height={20} />
              </TouchableOpacity>

              {/* RIGHT button: inner (left) flat, outer right rounded */}
              <TouchableOpacity
                style={styles.socialPillRight}
                activeOpacity={0.8}
                onPress={() => {
                  // handle SheerID auth
                }}
              >
                <Icon2 width={36} height={20} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF0FF' },
  header: {
    paddingTop: 60,
    paddingBottom: 80,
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
  welcome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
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
    color: '#E8083E',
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
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: FONTS.opensan,
  },
  prompt: {
    textAlign: 'center',
    marginTop: 8,
    color: '#333',
    fontSize: 14,
    fontFamily: FONTS.opensan,
  },
  link: {
    color: '#E8083E',
    fontWeight: 'bold',
    fontFamily: FONTS.opensan,
  },
  separator: {
    borderBottomWidth: 5,
    borderColor: '#000000',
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

  // LEFT button (Google): rounded only on the outside (left)
  socialPillLeft: {
    width: 57,
    height: 19,
    backgroundColor: '#BFC3FF',
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    borderTopRightRadius: 0,     // inner side flat
    borderBottomRightRadius: 0,  // inner side flat
    opacity: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // RIGHT button (Sheer ID): rounded only on the outside (right)
  socialPillRight: {
    width: 57,
    height: 19,
    backgroundColor: '#BFC3FF',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    borderTopLeftRadius: 0,      // inner side flat
    borderBottomLeftRadius: 0,   // inner side flat
    opacity: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
