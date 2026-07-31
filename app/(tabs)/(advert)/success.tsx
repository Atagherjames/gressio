import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';

export default function AdvertSuccess() {
  const router = useRouter();
  const { user } = useAuthStore();

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>


      <View style={styles.content}>
        <AppText style={styles.mainHeading}>YOUR AD IS SUBMITTED{'\n'}FOR REVIEW</AppText>
        <AppText style={styles.subHeading}>
          YOU'LL GET A NOTIFICATION ONCE{'\n'}APPROVED AND SCHEDULED
        </AppText>

        <TouchableOpacity
          style={styles.viewAdBtn}
          activeOpacity={0.8}
          onPress={() => router.replace('/(tabs)/(advert)/main')}
        >
          <AppText style={styles.viewAdText}>VIEW AD</AppText>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  headerCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
  },
  headerProfileImg: {
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 60,
    alignItems: 'center',
  },
  mainHeading: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 32,
  },
  subHeading: {
    fontSize: 14,
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 40,
  },
  viewAdBtn: {
    backgroundColor: COLORS.blue,
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 20,
  },
  viewAdText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
  },
});
