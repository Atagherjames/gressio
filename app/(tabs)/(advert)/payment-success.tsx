import ThumbsUp from '@/components/icons/ThumbsUp';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

export default function PaymentSuccess() {
  const router = useRouter();
  const { amount } = useLocalSearchParams();
  const displayAmount = amount ? Number(amount).toLocaleString() : '0';

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <ThumbsUp width={80} height={80} />
        </View>

        <AppText style={styles.mainHeading}>PAYMENT SUCCESSFUL</AppText>
        <AppText style={styles.totalText}>TOTAL: ₦{displayAmount}</AppText>

        <TouchableOpacity
          style={styles.backBtn}
          activeOpacity={0.8}
          onPress={() => router.navigate('/(tabs)/(advert)/success')}
        >
          <AppText style={styles.backBtnText}>Back to Shop</AppText>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 60,
  },
  iconCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  mainHeading: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    marginBottom: 32,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  totalText: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    marginBottom: 40,
  },
  backBtn: {
    backgroundColor: COLORS.blue,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 8,
    alignItems: 'center',
    width: 200,
  },
  backBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
  },
});
