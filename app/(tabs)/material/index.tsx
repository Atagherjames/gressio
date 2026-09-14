import filterOptions from '@/assets/data/filterOptions.json';
import ComingSoonModal from '@/components/ComingSoonModal';
import AspirantCard from '@/components/icons/AspirantCard';
import OthersCard from '@/components/icons/OthersCard';
import StudentCard from '@/components/icons/StudentCard';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Avatar from '@/components/ui/Avatar';
import CustomInput from '@/components/ui/CustomInput';
import DropdownSelector from '@/components/ui/DropdownSelector';
import COLORS from '@/constants/colors';
import { useUpdateStudyProfile } from '@/hooks/useUser';
import { useAuthStore } from '@/store/auth';
import { jambRegSchema } from '@/utils/schemas';
import * as Burnt from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import { Redirect, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';
const { width } = Dimensions.get('window');

const Index = () => {
  const router = useRouter();
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [comingSoonVisible, setComingSoonVisible] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState('');

  // Loading State
  const [isLoadingOptions, setIsLoadingOptions] = useState(true);

  // Aspirant State
  const [aspirantSchool, setAspirantSchool] = useState('');
  const [aspirantCourse, setAspirantCourse] = useState('');
  const [jambReg, setJambReg] = useState('');
  const [jambError, setJambError] = useState<string | null>(null);
  const [allowCheck, setAllowCheck] = useState(true);

  // Student State
  const [studentSchool, setStudentSchool] = useState('');
  const [studentFaculty, setStudentFaculty] = useState('');
  const [studentDepartment, setStudentDepartment] = useState('');
  const [studentLevel, setStudentLevel] = useState('');
  const [studentMatNo, setStudentMatNo] = useState('');
  const [studentAllowCheck, setStudentAllowCheck] = useState(true);

  // Others State
  const [othersEmployment, setOthersEmployment] = useState('');
  const [othersInterest, setOthersInterest] = useState('');
  const [othersGoal, setOthersGoal] = useState('');
  const [othersAllowCheck, setOthersAllowCheck] = useState(true);

  const user = useAuthStore((state: any) => state.user);
  const { mutateAsync: updateStudyProfile, isPending: isSubmitting } = useUpdateStudyProfile();

  const handleJambChange = (text: string) => {
    const formatted = text.toUpperCase().replace(/\s+/g, '');
    setJambReg(formatted);

    if (!formatted) {
      setJambError(null);
      return;
    }

    const result = jambRegSchema.safeParse(formatted);
    if (!result.success) {
      setJambError(result.error.issues[0]?.message || 'Invalid JAMB number');
    } else {
      setJambError(null);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoadingOptions(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  if (user?.studyCategory === 'STUDENT') {
    return <Redirect href="/(tabs)/material/student" />;
  }
  if (user?.studyCategory === 'OTHERS') {
    return <Redirect href="/(tabs)/material/others" />;
  }
  if (user?.studyCategory === 'ASPIRANT') {
    return <Redirect href="/(tabs)/material/aspirant" />;
  }

  const handleContinue = async (type: 'aspirant' | 'student' | 'others') => {
    try {
      let payload: any = {};

      if (type === 'aspirant') {
        if (!aspirantSchool || !aspirantCourse || !jambReg) {
          Burnt.toast({ title: 'Missing fields', message: 'Please fill out all required fields to continue.', preset: 'error', duration: 3 });
          return;
        }
        const result = jambRegSchema.safeParse(jambReg);
        if (!result.success) {
          setJambError(result.error.issues[0]?.message || 'Invalid JAMB number');
          return;
        }
        payload = {
          studyCategory: 'ASPIRANT',
          aspirantSchoolOfChoice: aspirantSchool,
          aspirantCourseOfChoice: aspirantCourse,
          jambRegNumber: jambReg,
          allowAdmissionCheck: allowCheck,
        };
      } else if (type === 'student') {
        if (!studentSchool || !studentFaculty || !studentDepartment || !studentLevel || !studentMatNo) {
          Burnt.toast({ title: 'Missing fields', message: 'Please fill out all required fields to continue.', preset: 'error', duration: 3 });
          return;
        }
        payload = {
          studyCategory: 'STUDENT',
          university: studentSchool,
          faculty: studentFaculty,
          department: studentDepartment,
          level: studentLevel,
          allowContentPersonalization: studentAllowCheck,
        };
      } else if (type === 'others') {
        if (!othersEmployment || !othersInterest || !othersGoal) {
          Burnt.toast({ title: 'Missing fields', message: 'Please fill out all required fields to continue.', preset: 'error', duration: 3 });
          return;
        }
        payload = {
          studyCategory: 'OTHERS',
          employmentStatus: othersEmployment,
          areaOfInterest: othersInterest,
          learningGoal: othersGoal,
          allowContentPersonalization: othersAllowCheck,
        };
      }

      await updateStudyProfile(payload);
    } catch (e) {
    }
  };

  const isAspirantValid = Boolean(aspirantSchool && aspirantCourse && jambReg && !jambError);

  return (
    <ScreenWrapper bg={COLORS.white}>
      <Spinner visible={isLoadingOptions || isSubmitting} color={COLORS.primary} />
      <AppHeader
        title="STUDY"
        isGradient
        left={
          <View></View>
        }
        right={
          <View style={styles.avatarContainer}>
            <Avatar uri={user?.profileImage} size={32} />
          </View>
        }
      />

      <KeyboardAwareScrollView
        bottomOffset={20}
        style={{ flex: 1 }}
        contentContainerStyle={styles.contentContainer}
      >
        <AppText style={styles.welcomeText}>WELCOME TO STUDY HUB</AppText>
        <AppText style={styles.subWelcomeText}>Choose your level and start learning!</AppText>

        {/* Aspirant Card & Form */}
        <View style={styles.cardContainer}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setActiveCard(activeCard === 'aspirant' ? null : 'aspirant')}
            style={styles.svgWrapper}
          >
            <AspirantCard width="100%" height={106} isActive={activeCard === 'aspirant'} />
          </TouchableOpacity>

          {activeCard === 'aspirant' && (
            <View style={[styles.formContainer, { backgroundColor: COLORS.aspirantBg }]}>
              <DropdownSelector
                label="SCHOOL OF CHOICE"
                placeholder="SCHOOL OF CHOICE"
                data={filterOptions.CAMPUSES}
                value={aspirantSchool}
                onSelect={setAspirantSchool}
                title="Select School"
              />

              <DropdownSelector
                label="COURSE OF CHOICE"
                placeholder="COURSE OF CHOICE"
                data={filterOptions.DEPARTMENTS}
                value={aspirantCourse}
                onSelect={setAspirantCourse}
                title="Select Course"
              />

              <View style={styles.inputGroup}>
                <AppText style={styles.label}>JAMB REG NUMBER</AppText>
                <CustomInput
                  placeholder="JAMB REG NUMBER"
                  value={jambReg}
                  onChangeText={handleJambChange}
                  autoCapitalize="characters"
                  maxLength={14}
                  error={jambError || undefined}
                />
              </View>

              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={() => setAllowCheck(!allowCheck)}
              >
                <Ionicons
                  name={allowCheck ? "checkmark-circle" : "ellipse-outline"}
                  size={20}
                  color={COLORS.black}
                />
                <AppText style={styles.checkboxText}>allow gressio to check admission status</AppText>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.continueButton, !isAspirantValid && { opacity: 0.5 }]}
                onPress={() => handleContinue('aspirant')}
                disabled={!isAspirantValid}
              >
                <AppText style={styles.continueButtonText}>CONTINUE</AppText>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Student Card */}
        <View style={styles.cardContainer}>
          <TouchableOpacity activeOpacity={0.9} onPress={() => {
            setActiveCard(activeCard === 'student' ? null : 'student');
          }} style={styles.svgWrapper}>
            <StudentCard width="100%" height={106} isActive={activeCard === 'student'} />
          </TouchableOpacity>

          {activeCard === 'student' && (
            <View style={[styles.formContainer, { backgroundColor: COLORS.studentBg }]}>
              <DropdownSelector
                label="SCHOOL"
                placeholder="UNIVERSITY OF JOS"
                data={filterOptions.CAMPUSES}
                value={studentSchool}
                onSelect={setStudentSchool}
                title="Select School"
              />

              <View style={styles.rowGroup}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <DropdownSelector
                    label="FACULTY"
                    placeholder="FACULTY OF ART"
                    data={filterOptions.FACULTIES || []}
                    value={studentFaculty}
                    onSelect={setStudentFaculty}
                    title="Select Faculty"
                  />
                </View>

                <View style={{ flex: 1, marginLeft: 8 }}>
                  <DropdownSelector
                    label="DEPARTMENT"
                    placeholder="VET. MEDICINE"
                    data={filterOptions.DEPARTMENTS || []}
                    value={studentDepartment}
                    onSelect={setStudentDepartment}
                    title="Select Department"
                  />
                </View>
              </View>

              <View style={styles.rowGroup}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <DropdownSelector
                    label="LEVEL"
                    placeholder="500L"
                    data={['100L', '200L', '300L', '400L', '500L', '600L', '700L']}
                    value={studentLevel}
                    onSelect={setStudentLevel}
                    title="Select Level"
                  />
                </View>

                <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                  <AppText style={styles.label}>MAT NO.</AppText>
                  <CustomInput
                    placeholder="UJ/2020/VM/0145"
                    value={studentMatNo}
                    onChangeText={setStudentMatNo}
                  />
                </View>
              </View>

              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={() => setStudentAllowCheck(!studentAllowCheck)}
              >
                <Ionicons
                  name={studentAllowCheck ? "checkmark-circle" : "ellipse-outline"}
                  size={20}
                  color={COLORS.black}
                />
                <AppText style={styles.checkboxText}>allow for course and content personalization</AppText>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.continueButton}
                onPress={() => handleContinue('student')}
              >
                <AppText style={styles.continueButtonText}>CONTINUE</AppText>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Others Card */}
        <View style={styles.cardContainer}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => {
              setSelectedFeature('Others Category');
              setComingSoonVisible(true);
            }}
            style={styles.svgWrapper}
          >
            <OthersCard width="100%" height={106} isActive={false} />
          </TouchableOpacity>
          {/*
          <TouchableOpacity activeOpacity={0.9} onPress={() => setActiveCard(activeCard === 'others' ? null : 'others')} style={styles.svgWrapper}>
            <OthersCard width="100%" height={106} isActive={activeCard === 'others'} />
          </TouchableOpacity>

          {activeCard === 'others' && (
            <View style={[styles.formContainer, { backgroundColor: COLORS.othersBg }]}>
              <DropdownSelector
                label="EMPLOYMENT STATUS"
                placeholder="SELF EMPLOYED"
                data={OTHERS_EMPLOYMENT_DATA}
                value={othersEmployment}
                onSelect={setOthersEmployment}
                title="Select Employment Status"
              />

              <DropdownSelector
                label="AREA OF INTREST"
                placeholder="CAREER DEVELOPMENT"
                data={OTHERS_INTEREST_DATA}
                value={othersInterest}
                onSelect={setOthersInterest}
                title="Select Area of Interest"
              />

              <DropdownSelector
                label="LEARNING GOAL"
                placeholder="GET A JOB"
                data={OTHERS_GOAL_DATA}
                value={othersGoal}
                onSelect={setOthersGoal}
                title="Select Learning Goal"
              />

              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={() => setOthersAllowCheck(!othersAllowCheck)}
              >
                <Ionicons
                  name={othersAllowCheck ? "checkmark-circle" : "ellipse-outline"}
                  size={20}
                  color={COLORS.black}
                />
                <AppText style={styles.checkboxText}>allow for peonalized learning experience</AppText>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.continueButton}
                onPress={() => handleContinue('others')}
              >
                <AppText style={styles.continueButtonText}>CONTINUE</AppText>
              </TouchableOpacity>
            </View>
          )}
          */}
        </View>
      </KeyboardAwareScrollView>

      <ComingSoonModal
        visible={comingSoonVisible}
        onClose={() => setComingSoonVisible(false)}
        title={selectedFeature}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 68,
    paddingBottom: 100,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.primary,
    marginBottom: 4,
  },
  subWelcomeText: {
    fontSize: 14,
    color: COLORS.tabColor,
    marginBottom: 24,
  },
  cardContainer: {
    marginBottom: 16,
  },
  svgWrapper: {
    width: '100%',
    height: 106,
    zIndex: 2,
  },
  formContainer: {
    marginTop: -20,
    paddingTop: 36,
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginHorizontal: 16,
    zIndex: 1,
  },
  inputGroup: {
    marginBottom: 16,
  },
  rowGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkboxText: {
    color: COLORS.red,
    fontStyle: 'italic',
    fontWeight: 'bold',
    fontSize: 12,
    marginLeft: 8,
  },
  continueButton: {
    backgroundColor: COLORS.blue,
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default Index;
