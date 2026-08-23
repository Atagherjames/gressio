import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import GressioLogo from '@/components/ui/GressioLogo';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useAuth, useGlobalAuthActions } from '@/hooks/ctx';
import { useRegister } from '@/hooks/useAuth';
import { signupSchema, SignupSchema } from '@/utils/schemas';
import * as Burnt from '@/utils/toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';
import Svg, { Defs, Rect } from 'react-native-svg';
import Google from '../../assets/images/icons/google.svg';
import { ROUTES } from '../../constants/routes';

const { width } = Dimensions.get('window');

export default function Index() {
  const [showPassword, setShowPassword] = useState(false);
  const [legalVisible, setLegalVisible] = useState(false);

  const { isGoogleLoginInProgress, authError, setAuthError } = useAuth();
  const { signInWithGoogle, isGoogleLoading } = useGlobalAuthActions();
  const { mutate: register, isPending: isRegisterPending } = useRegister();

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<SignupSchema>({
    mode: 'onChange',
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: '',
      identifier: '',
      password: '',
    },
  });

  const onSubmit = (data: SignupSchema) => {
    if (setAuthError) setAuthError(null);

    register({
      username: data.username.trim(),
      identifier: data.identifier.trim(),
      password: data.password,
    });
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <Spinner visible={isRegisterPending || isGoogleLoading || isGoogleLoginInProgress} color={COLORS.primary} />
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
          <AppText style={styles.welcome}>SIGN UP NOW</AppText>
        </View>

        <View style={styles.form}>
          <Controller
            control={control}
            name="username"
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomInput
                placeholder="USERNAME"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                icon={<MaterialIcons name="person" size={22} color={COLORS.grey} />}
                error={errors.username?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="identifier"
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomInput
                placeholder="EMAIL/PHONE NO"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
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

          <TouchableOpacity 
            style={[styles.button, !isValid && { opacity: 0.5 }]} 
            onPress={handleSubmit(onSubmit)}
            disabled={!isValid}
          >
            <AppText style={styles.buttonText}>SIGN UP</AppText>
          </TouchableOpacity>

          <AppText style={styles.prompt}>
            {'Already have an account? '}
            <AppText
              style={styles.link}
              onPress={() => router.replace(ROUTES.login)}
            >
              Login.
            </AppText>
          </AppText>

          <View style={styles.separator} />

          <View style={styles.socialContainer}>
            <AppText style={styles.orText}>or sign up using</AppText>
            <View style={styles.socialIcons}>
              <TouchableOpacity
                style={styles.socialPillLeft}
                activeOpacity={0.8}
                onPress={() => signInWithGoogle()}
              >
                <Google width={36} height={20} />
              </TouchableOpacity>

              {/* <TouchableOpacity
                style={styles.socialPillRight}
                activeOpacity={0.8}
                onPress={() => { }}
              >
                <Icon2 width={36} height={20} />
              </TouchableOpacity> */}
            </View>

            <AppText style={styles.legalText}>
              By signing up you agree to the{' '}
              <AppText style={styles.legalLink} onPress={() => setLegalVisible(true)}>
                Terms
                {' '}
                and{' '}
              </AppText>
              <AppText style={styles.legalLink} onPress={() => setLegalVisible(true)}>
                Privacy Policy
              </AppText>
              .
            </AppText>
          </View>
        </View>
      </KeyboardAwareScrollView>

      <Modal
        visible={legalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLegalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          {/* Backdrop press to close */}
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            activeOpacity={1}
            onPress={() => setLegalVisible(false)}
          />
          <View style={styles.modalContent}>
            <AppText style={styles.modalTitle}>GRESSIO TERMS OF USE</AppText>

            <ScrollView
              style={styles.modalBody}
              showsVerticalScrollIndicator={false}
            >
              <AppText style={styles.modalSectionTitle}>Acceptance</AppText>
              <AppText style={styles.modalText}>
                By using <AppText style={styles.modalBrand}>Gressio</AppText>, you agree to
                these terms and our privacy policy.
              </AppText>

              <AppText style={styles.modalSectionTitle}>Eligibility</AppText>
              <AppText style={styles.modalText}>
                You must be a verified student or authorized user to use{' '}
                <AppText style={styles.modalBrand}>Gressio</AppText>. Some features may require
                identity confirmation (e.g., student ID, edu email).
              </AppText>

              <AppText style={styles.modalSectionTitle}>User Responsibilities</AppText>
              <AppText style={styles.modalText}>
                You agree to.{'\n'}
                • Use <AppText style={styles.modalBrand}>Gressio</AppText> for lawful purposes.
                {'\n'}
                • Not upload harmful, abusive, or misleading content.{'\n'}
                • Respect intellectual property and copyright rules.{'\n'}
                • Keep your login details private.
              </AppText>

              <AppText style={styles.modalSectionTitle}>Content Ownership</AppText>
              <AppText style={styles.modalText}>
                You retain ownership of your uploaded content. By uploading, you grant{' '}
                <AppText style={styles.modalBrand}>Gressio</AppText> a limited license to
                display and distribute it within the app.{' '}
                <AppText style={styles.modalBrand}>Gressio</AppText> reserves the right to
                remove content violating policies.
              </AppText>

              <AppText style={styles.modalSectionTitle}>AI Study Helper Disclaimer</AppText>
              <AppText style={styles.modalText}>
                The AI feature is for educational support only and does not replace
                lecturers or official academic sources.
              </AppText>

              <AppText style={styles.modalSectionTitle}>Limitation of Liability</AppText>
              <AppText style={styles.modalText}>
                <AppText style={styles.modalBrand}>Gressio</AppText> is provided "as is." We do
                not guarantee uninterrupted service or absolute accuracy of content. We
                are not responsible for loss, damage, or academic errors caused by user
                misuse or third‑party actions.
              </AppText>

              <AppText style={styles.modalSectionTitle}>Termination</AppText>
              <AppText style={styles.modalText}>
                We may suspend or terminate accounts that violate terms or abuse platform
                features.
              </AppText>

              <AppText style={styles.modalSectionTitle}>Governing Law</AppText>
              <AppText style={styles.modalText}>
                These terms are governed by the laws of the Federal Republic of Nigeria
                (and applicable international data laws for global users).
              </AppText>
            </ScrollView>

            <TouchableOpacity
              style={styles.modalPrimaryBtn}
              onPress={() => setLegalVisible(false)}
              activeOpacity={0.85}
            >
              <AppText style={styles.modalPrimaryText}>Accept All</AppText>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 60,
    paddingBottom: 40,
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
    color: COLORS.white,
    marginTop: 10,
    transform: [{ translateY: 15 }],
    fontFamily: FONTS.italic,
    letterSpacing: 0.5,
  },

  form: { padding: 20 },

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
    borderColor: COLORS.primary,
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

  legalText: {
    marginTop: 10,
    fontSize: 12,
    color: COLORS.pureBlack,
    fontFamily: FONTS.italic,
    textAlign: 'center',
  },
  legalLink: {
    color: COLORS.red,
    fontFamily: FONTS.italic,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: COLORS.modalOverlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    maxHeight: '70%',
    backgroundColor: COLORS.milky,
    borderRadius: 12,
    padding: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: FONTS.opensan,
    marginBottom: 8,
    color: COLORS.primary,
    textAlign: 'center',
  },
  modalBody: {
    marginBottom: 12,
  },
  modalSectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
    color: COLORS.pureBlack,
    marginTop: 8,
    marginBottom: 2,
  },
  modalBrand: {
    fontFamily: FONTS.opensan,
    fontWeight: '700',
  },
  modalText: {
    fontSize: 12,
    color: COLORS.textDark,
    fontFamily: FONTS.opensan,
    lineHeight: 18,
  },
  modalPrimaryBtn: {
    marginTop: 4,
    alignSelf: 'center',
    paddingHorizontal: 28,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: COLORS.blue,
  },
  modalPrimaryText: {
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
    fontSize: 13,
  },
});
