import Camera from '@/assets/images/icons/camera.svg';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import CustomInput from '@/components/ui/CustomInput';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const TAB_BAR_HEIGHT = 90;

const Index: React.FC = () => {


  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [gender, setGender] = useState('');
  const [school, setSchool] = useState('');
  const [courseOfStudy, setCourseOfStudy] = useState('');


  
  return (
    <ScreenWrapper bg={COLORS.milky}>
      {/* Top bar */}
      <AppHeader title="EDIT PROFILE" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        showsVerticalScrollIndicator={false}
      >
        {/* Dark header with avatar */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>EDIT PROFILE</Text>

          <View style={styles.avatarWrapper}>
            <Image
              source={require('@/assets/images/profile.png')}
              style={styles.avatar}
            />
            {/* This MUST come after Image so it renders on top */}
            <TouchableOpacity style={styles.avatarEditBtn}>
              <Camera height={22} width={22} fill="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Card content */}
        <View style={styles.card}>
          {/* PERSONAL INFORMATION */}
          <Text style={styles.sectionLabel}>PERSONAL INFORMATION</Text>

         
          <CustomInput placeholder="First Name" value={firstName} onChangeText={setFirstName} />
          <CustomInput placeholder="Last Name" value={lastName} onChangeText={setLastName} />

          <CustomInput placeholder="Phone Number" value={phoneNumber} onChangeText={setPhoneNumber} keyboardType="phone-pad" />
          <CustomInput placeholder="Email Address" value={emailAddress} onChangeText={setEmailAddress} keyboardType="email-address" />
          <CustomInput placeholder="Gender" value={gender} onChangeText={setGender} />

          {/* SCHOOL INFORMATION */}
          <Text style={[styles.sectionLabel, { marginTop: 20 }]}>
            SCHOOL INFORMATION
          </Text>

          <CustomInput placeholder="School" value={school} onChangeText={setSchool} />
          <CustomInput placeholder="Course of Study" value={courseOfStudy} onChangeText={setCourseOfStudy} />

          {/* Save button */}
          <TouchableOpacity style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>SAVE</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

type InputProps = {
  label: string;
} & React.ComponentProps<typeof TextInput>;

const Input: React.FC<InputProps> = ({ label, ...props }) => {
  return (
    <View style={styles.inputGroup}>
      <TextInput
        placeholder={label}
        placeholderTextColor="#A3A3B5"
        style={styles.input}
        {...props}
      />
    </View>
  );
};

const AVATAR_SIZE = 96;
const EDIT_SIZE = 40;
const EDIT_RADIUS = EDIT_SIZE / 2;

const styles = StyleSheet.create({
  scroll: {
    backgroundColor: COLORS.milky,
  },

  header: {
    paddingTop: 16,
    paddingBottom: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 14,
    letterSpacing: 1,
    fontWeight: '600',
    textAlign: 'center',
        fontFamily: FONTS.opensan,
  },

  avatarWrapper: {
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: 2,
    borderColor: '#fff',
  },
  avatarEditBtn: {
    position: 'absolute',
    bottom: -EDIT_RADIUS + 4,
    right: 100,
    width: EDIT_SIZE,
    height: EDIT_SIZE,
    
  },

  card: {
    marginHorizontal: 5,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 32,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#312E3F',
    marginBottom: 10,
        fontFamily: FONTS.opensan,
  },

  inputGroup: {
    marginBottom: 10,
  },
  input: {
    height: 44,
    borderRadius: 7,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 0,
    fontSize: 14,
    color: '#1E1B3A',
    
  },

  saveBtn: {
    marginTop: 24,
    backgroundColor: "#BFC3FF",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 0.5,
    fontFamily: FONTS.opensan,
  },
});

export default Index;
