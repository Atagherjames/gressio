import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useAuth } from '@/hooks/ctx';
// Make sure to import saveSecureItem if it lives in a utility file, e.g.:
// import { saveSecureItem } from '@/utils/storage'; 
import { saveSecureItem } from '@/hooks/function';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import AppText from '@/components/ui/AppText';
import Spinner from 'react-native-loading-spinner-overlay';
import { OnboardingPageProps as OnboardingPage } from '@/types/screen';

const { width } = Dimensions.get('window');

interface CustomOnboardingPage extends OnboardingPage {
  titleColor: string;
  descriptionColor: string;
}

const onboardingPages: CustomOnboardingPage[] = [
  {
    bgColor: '#EEF0FF',
    image: require('../assets/images/onboard1.png'),
    title: 'Catch Every\nGist On Campus',
    titleColor: '#000000',
    description:
      'Never miss out on the latest campus news, trends, and events happening on campus.',
    descriptionColor: '#111827',
  },
  {
    bgColor: '#723C9E',
    image: require('../assets/images/onboard2.png'),
    title: 'Access Lecture\nNotes Easily',
    titleColor: '#FFFFFF',
    description:
      'Download and read handouts, materials, and past questions anytime, anywhere.',
    descriptionColor: '#FFFFFF',
  },
  {
    bgColor: '#FFFCF7',
    image: require('../assets/images/onboard3.png'),
    title: 'Connect, Share &\nHave Fun',
    titleColor: '#E8083E',
    description:
      'Join a community of students — share short videos, posts, and memories.',
    descriptionColor: '#111827',
  },
  {
    bgColor: '#FE8125',
    image: require('../assets/images/onboard4.png'),
    title: 'Ready to\nExperience Gressio?',
    titleColor: '#FFFFFF',
    description:
      'Create your account or log in to begin your campus journey with us.',
    descriptionColor: '#FFFFFF',
  },
];

const AUTO_SWITCH_INTERVAL = 3500;

const Onboarding: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState<number>(0);
  const router = useRouter();
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { setHasOnboarded } = useAuth();

  const completeOnboarding = async () => {
    setLoading(true);
    try {
      // 1. Save to secure storage
      await saveSecureItem('onboardingStatus', { hasOnboarded: true });

      // 2. Update Auth Context
      if (setHasOnboarded) {
        setHasOnboarded(true);
      }

      // 3. Navigate to Home
      router.replace('/');
    } catch (error) {
      console.error('Failed to complete onboarding:', error);
    } finally {
      setLoading(false);
    }
  };
  // --- RESTORED LOGIC END ---

  useEffect(() => {
    if (page < onboardingPages.length - 1) {
      intervalRef.current = setTimeout(() => {
        setPage((prev) => prev + 1);
      }, AUTO_SWITCH_INTERVAL);
    } else {
      // If we are on the last page, wait, then finish automatically
      intervalRef.current = setTimeout(async () => {
        await completeOnboarding();
      }, AUTO_SWITCH_INTERVAL);
    }

    return () => {
      if (intervalRef.current) {
        clearTimeout(intervalRef.current);
      }
    };
  }, [page, router]);

  const handleGetStarted = async () => {
    // Button now immediately finishes onboarding
    await completeOnboarding();
  };

  const current = onboardingPages[page];
  const isEdgeImagePage = page === 1 || page === 3;

  return (
    <ScreenWrapper bg={current.bgColor} style={{ flex: 1 }}>
      <Spinner visible={loading} color={COLORS.primary} />

      <View style={styles.headerSection}>
        <View style={styles.topBar}>
          <Image
            source={require('../assets/images/icon1.png')}
            style={styles.topLogo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.titleBlock}>
          <AppText style={[styles.title, { color: current.titleColor }]}>
            {current.title}
          </AppText>
        </View>
      </View>

      <View style={styles.imageContainer}>
        {isEdgeImagePage ? (
          <View style={styles.edgeImageWrapper}>
            <Image
              source={current.image}
              style={styles.edgeImage}
              resizeMode="contain"
            />
          </View>
        ) : (
          <Image
            source={current.image}
            style={styles.centerImage}
            resizeMode="contain"
          />
        )}
      </View>

      <View style={styles.bottomSection}>
        <View style={styles.descriptionBlock}>
          <AppText style={[styles.description, { color: current.descriptionColor }]}>
            {current.description}
          </AppText>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
          <AppText style={styles.buttonText}>GET STARTED</AppText>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
};

export default Onboarding;

const styles = StyleSheet.create({
  headerSection: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  topLogo: {
    width: 28,
    height: 28,
  },
  titleBlock: {},
  title: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
    lineHeight: 32,
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
  },
  centerImage: {
    width: width - 32,
    height: '100%',
  },
  edgeImageWrapper: {
    width: width,
    height: '100%',
    alignItems: 'flex-start',
    overflow: 'hidden',
  },
  edgeImage: {
    width: '95%',
    height: '100%',
    marginLeft: -10,
  },
  bottomSection: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    justifyContent: 'flex-end',
  },
  descriptionBlock: {
    marginBottom: 24,
  },
  description: {
    fontSize: 14,
    fontFamily: FONTS.opensan,
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#111827',
    borderRadius: 8,
    paddingVertical: 16,
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 17,
    textAlign: 'center',
    fontFamily: FONTS.opensan,
  },
});