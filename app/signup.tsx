import ScreenWrapper from '@/components/ScreenWrapper';
import CustomInput from '@/components/ui/CustomInput';
import COLORS from '@/constants/colors';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Google from "../assets/images/icons/google.svg";
import Icon2 from "../assets/images/icons/icon2.svg";
import { ROUTES } from '../constants/routes';

const { width } = Dimensions.get('window');

export default function SignUp() {
  const [username, setUsername] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <ScreenWrapper statusBarBg={COLORS.primary}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>  
      <View style={styles.header}>
        <Image
          source={require('../assets/images/icon.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />
        <Text style={styles.welcome}>Welcome Back</Text>
        <Text style={styles.subtitle}>progress and social</Text>
      </View>

      <View style={styles.form}>
        <CustomInput
          placeholder="USERNAME"
          value={username}
          onChangeText={setUsername}
          icon={<MaterialIcons name="person" size={22} color={COLORS.grey} />}
        />
        <CustomInput
          placeholder="EMAIL/MAT. NO/PHONE NO"
          value={identifier}
          onChangeText={setIdentifier}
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
          onIconPress={() => setShowPassword((show) => !show)}
        />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>SIGN UP</Text>
        </TouchableOpacity>
        <Text style={styles.prompt}>
          {"dont have an account. "}
          <Text style={styles.link} onPress={() => router.replace(ROUTES.login)}>
            Login.
          </Text>
        </Text>
        <View style={styles.separator}></View>
        <View style={styles.socialContainer}>
          <Text style={styles.orText}>or sign up using</Text>
          <View style={styles.socialIcons}>
             < Google width={32} height={32} style={styles.socialIcon} /> 
              <Icon2 width={32} height={32} style={styles.socialIcon} />
          </View>
        </View>
      </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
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
  link: { color: "#E8083E", fontWeight: 'bold' },
  separator: {
    borderBottomWidth: 2,
    borderColor: COLORS.primary,
    marginVertical: 12,
    marginHorizontal: 10,
  },
  socialContainer: { marginTop: 12, alignItems: 'center' },
  orText: { marginBottom: 8, color: COLORS.primary },
  socialIcons: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  socialIcon: { width: 32, height: 32, marginHorizontal: 10 },
});
