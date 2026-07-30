import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

export default function AdvertSuccess() {
  const router = useRouter();
  const { user } = useAuthStore();

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <AppHeader
        title="ADVERT PAGE"
        titleColor={COLORS.white}
        right={
          <View style={styles.headerCircle}>
            {user?.profileImage ? (
              <Image source={{ uri: user.profileImage }} style={styles.headerProfileImg} />
            ) : null}
          </View>
        }
      />

      <View style={styles.content}>
        <AppText style={styles.mainHeading}>YOUR AD IS SUBMITTED{'\n'}FOR REVIEW</AppText>
        <AppText style={styles.subHeading}>
          YOU'LL GET A NOTIFICATION ONCE{'\n'}APPROVED AND SCHEDULED
        </AppText>

        <TouchableOpacity
          style={styles.viewAdBtn}
          activeOpacity={0.8}
          onPress={() => router.push('/(advert)/main')}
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
    paddingTop: 84,
    alignItems: 'flex-start',
  },
  mainHeading: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    textAlign: 'left',
    marginBottom: 16,
    lineHeight: 32,
  },
  subHeading: {
    fontSize: 14,
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    textAlign: 'left',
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
