import { initializePayment, verifyPayment } from '@/api/routes/payments';
import PaymentSuccessModal from '@/components/advert/PaymentSuccessModal';
import FlutterwaveCheckout from '@/components/FlutterwaveCheckout';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useAuthStore } from '@/store/auth';
import * as Burnt from '@/utils/toast';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';

export default function DurationBudget() {
  const router = useRouter();
  const { user } = useAuthStore();

  const [loading, setLoading] = useState(false);
  const [checkoutConfig, setCheckoutConfig] = useState<{ txRef: string; amount: number } | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const successTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleSuccessComplete = () => {
    if (successTimerRef.current) {
      clearTimeout(successTimerRef.current);
      successTimerRef.current = null;
    }
    setShowSuccessModal(false);
    router.dismissAll();
    router.replace('/(advert)/main');
  };

  const handleStartAd = async () => {
    try {
      setLoading(true);
      // Initialize payment for 24 hours advert
      const res = await initializePayment({
        type: 'ADVERT_PURCHASE',
        advertDurationHours: 24,
      });
      setCheckoutConfig({
        txRef: res.txRef,
        amount: res.amount,
      });
    } catch (error: any) {
      const message = error?.response?.data?.message || 'Failed to initialize payment';
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = async (data: any) => {
    try {
      setLoading(true);
      await verifyPayment({
        txRef: checkoutConfig!.txRef,
        flwTransactionId: data.transaction_id?.toString() || data.id?.toString(),
      });
      setCheckoutConfig(null);

      // Show the modal
      setShowSuccessModal(true);

      // Auto dismiss after 10 seconds and navigate
      successTimerRef.current = setTimeout(() => {
        handleSuccessComplete();
      }, 10000);

    } catch (error: any) {
      const message = error?.response?.data?.message || 'Payment verification failed';
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
      setCheckoutConfig(null);
    } finally {
      setLoading(false);
    }
  };

  // We don't return FlutterwaveCheckout early anymore!
  // It will be rendered at the bottom of the screen so the form stays visible.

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

      <Spinner visible={loading} color={COLORS.primary} />

      <KeyboardAwareScrollView
        bottomOffset={20}
        contentContainerStyle={[styles.content, { flexGrow: 1 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <AppText style={styles.mainHeading}>4. DURATION & BUDGET</AppText>
        <AppText style={styles.subHeading}>24 - HOUR STATUS ADS</AppText>

        {/* Duration */}
        <AppText style={styles.sectionTitle}>1. Duration</AppText>
        <CustomInput
          placeholder="AUTO-SET TO 24 HOUR"
          value=""
          onChangeText={() => { }}
          editable={false}
        />

        {/* Budget */}
        <AppText style={styles.sectionTitle}>2. Budget</AppText>
        <CustomInput
          placeholder="TOTAL COST (24 Hours)"
          value=""
          onChangeText={() => { }}
          editable={false}
        />

        {/* Budget Optimization */}
        <AppText style={styles.sectionTitle}>3. Budget Optimization</AppText>
        <View style={styles.optimizationCard}>
          <AppText style={styles.optimizationText}>Optimize for views</AppText>
          <AppText style={styles.optimizationText}>Optimize for Click</AppText>
        </View>

        {/* Preview & Pay */}
        <AppText style={styles.sectionTitleHuge}>4. PREVIEW & PAY</AppText>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.previewRow}>
          {/* Card 1 */}
          <View style={styles.previewCard}>
            <View style={styles.imagePlaceholder} />
            <AppText style={styles.previewTitle}>Catchy title</AppText>
            <AppText style={styles.previewDesc}>Description on ads</AppText>
            <TouchableOpacity style={styles.startAdBtn} activeOpacity={0.8} onPress={() => { }}>
              <AppText style={styles.startAdText}>Start an Ad</AppText>
            </TouchableOpacity>
          </View>

          {/* Card 2 */}
          <View style={styles.previewCard}>
            <View style={styles.imagePlaceholder} />
            <AppText style={styles.previewTitle}>Catchy title</AppText>
            <AppText style={styles.previewDesc}>Description on ads</AppText>
            <TouchableOpacity style={styles.startAdBtn} activeOpacity={0.8} onPress={() => { }}>
              <AppText style={styles.startAdText}>Start an Ad</AppText>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Campaign Summary */}
        <View style={styles.summaryBox}>
          <AppText style={styles.summaryTitle}>Campaign Summary</AppText>
          <AppText style={styles.summaryItem}>Type: 24 - hour status ads</AppText>
          <AppText style={styles.summaryItem}>Audience: whole campus</AppText>
          <AppText style={styles.summaryItem}>Duration: 24 hours</AppText>
          <AppText style={styles.summaryItem}>Cost: N1500</AppText>
        </View>

        <TouchableOpacity style={styles.checkoutBtn} activeOpacity={0.8} onPress={handleStartAd}>
          <AppText style={styles.checkoutBtnText}>Checkout</AppText>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </KeyboardAwareScrollView>

      {checkoutConfig && (
        <FlutterwaveCheckout
          txRef={checkoutConfig.txRef}
          amount={checkoutConfig.amount}
          onSuccess={handlePaymentSuccess}
          onCancel={() => setCheckoutConfig(null)}
          onInitError={(err) => {
            Burnt.toast({ title: 'Error', message: 'Failed to open checkout', preset: 'error', duration: 3 });
            setCheckoutConfig(null);
          }}
        />
      )}

      <PaymentSuccessModal
        visible={showSuccessModal}
        onClose={handleSuccessComplete}
      />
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
    paddingHorizontal: 16,
    paddingTop: 68,
    paddingBottom: 40,
  },
  mainHeading: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
    marginBottom: 4,
  },
  subHeading: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.grey,
    fontFamily: FONTS.opensan,
    marginBottom: 24,
    textTransform: 'uppercase',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
    marginBottom: 8,
    marginTop: 6,
  },
  sectionTitleHuge: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
    marginBottom: 16,
    marginTop: 16,
  },
  optimizationCard: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
  },
  optimizationText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.grey,
    fontFamily: FONTS.opensan,
    marginVertical: 4,
  },
  previewRow: {
    paddingBottom: 16,
  },
  previewCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 12,
    marginRight: 16,
    width: 160,
  },
  imagePlaceholder: {
    width: '100%',
    height: 120,
    backgroundColor: COLORS.milky,
    borderRadius: 8,
    marginBottom: 12,
  },
  previewTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
    marginBottom: 2,
  },
  previewDesc: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
    marginBottom: 12,
  },
  startAdBtn: {
    backgroundColor: COLORS.blue,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  startAdText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
  },
  summaryBox: {
    marginTop: 24,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    marginBottom: 4,
  },
  summaryItem: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    marginBottom: 4,
  },
  checkoutBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  checkoutBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '800',
    fontFamily: FONTS.opensan,
  },
});
