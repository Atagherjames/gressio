import ScreenWrapper from '@/components/ScreenWrapper';
import CustomInput from '@/components/ui/CustomInput';
import COLORS from '@/constants/colors';
import { useAuth } from '@/hooks/ctx';
import { saveSecureItem } from '@/hooks/function';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import Google from '../assets/images/icons/google.svg';
import Icon2 from '../assets/images/icons/icon2.svg';
import { ROUTES } from '../constants/routes';

const { width } = Dimensions.get('window');

export default function Login() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setIsLoggedIn } = useAuth();

  const handleLogin = async () => {
    const emailInput = identifier.trim().toLowerCase();

    setLoading(true);
    try {
      if (emailInput === 'admin@gmail.com' && password === 'admin123') {
        const token = 'gressio-admin-token-12345';

        await saveSecureItem('auth', {
          email: emailInput,
          token,
        });

        setIsLoggedIn(true);
        router.replace('/(tabs)');
      } else {
        alert('Invalid credentials. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <Spinner visible={loading}  color={COLORS.primary} />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.header}>
          <Image
            source={require('../assets/images/icon.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.welcome}>Welcome Back</Text>
          <Text style={styles.subtitle}>CONNECT, LEARN & EARN</Text>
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

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>LOGIN</Text>
          </TouchableOpacity>

          <Text style={styles.prompt}>
            {'dont have an account '}
            <Text
              style={styles.link}
              onPress={() => router.replace(ROUTES.signup)}
            >
              sign up.
            </Text>
          </Text>

          <View style={styles.separator} />

          <View style={styles.socialContainer}>
            <Text style={styles.orText}>or sign up using</Text>
            <View style={styles.socialIcons}>
              <Google width={32} height={32} style={styles.socialIcon} />
              <Icon2 width={32} height={32} style={styles.socialIcon} />
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF0FF' },
  header: {
    backgroundColor: COLORS.blue,
    paddingTop: 60,
    paddingBottom: 80,
    alignItems: 'center',
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  logoImage: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },
  welcome: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginTop: 10 },
  subtitle: { fontSize: 14, color: '#eef', marginTop: 2, marginBottom: 8 },
  form: { padding: 20 },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  prompt: { textAlign: 'center', marginTop: 8, color: '#333', fontSize: 14 },
  link: { color: '#E8083E', fontWeight: 'bold' },
  separator: {
    borderBottomWidth: 2,
    borderColor: COLORS.primary,
    marginVertical: 12,
    marginHorizontal: 10,
  },
  socialContainer: { marginTop: 12, alignItems: 'center' },
  orText: { marginBottom: 8, color: COLORS.primary },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialIcon: { width: 32, height: 32, marginHorizontal: 10 },
});
