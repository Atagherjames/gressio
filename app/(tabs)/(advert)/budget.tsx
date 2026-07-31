import { createAdRequest } from '@/api/routes/ads';
import { initializePayment, verifyPayment } from '@/api/routes/payments';
import FlutterwaveCheckout from '@/components/FlutterwaveCheckout';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import NormalPill from '@/components/ui/NormalPill';
import SimpleBox from '@/components/ui/SimpleBox';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useAdvertStore } from '@/store/advertStore';
import { useAuthStore } from '@/store/auth';
import * as Burnt from '@/utils/toast';
import { Image as ExpoImage } from 'expo-image';
import { useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';

const PreviewMedia = ({ url }: { url: string }) => {
  const isVideo = typeof url === 'string' && url.match(/\.(mp4|mov|webm)$/i);

  if (isVideo) {
    const player = useVideoPlayer(url, player => {
      player.loop = true;
      player.play();
    });
    return (
      <VideoView
        style={styles.previewImage}
        player={player}
        allowsFullscreen={false}
        contentFit="cover"
      />
    );
  }

  return (
    <ExpoImage
      source={{ uri: url }}
      style={styles.previewImage}
      contentFit="cover"
      contentPosition="top center"
      transition={200}
    />
  );
};

export default function DurationBudget() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { advertType, headline, shortDesc, longDesc, productPrice, mediaUrl, selectedSchool, selectedFaculty, selectedDept, selectedLevel, startDate, endDate, totalBudget, optimizationOption } = useAdvertStore();

  const [loading, setLoading] = useState(false);
  const [checkoutConfig, setCheckoutConfig] = useState<{ txRef: string; amount: number } | null>(null);

  const formatAudience = () => {
    const parts = [];
    if (selectedSchool) parts.push(selectedSchool);
    if (selectedFaculty) parts.push(selectedFaculty);
    if (selectedDept) parts.push(selectedDept);
    if (selectedLevel) parts.push(selectedLevel);
    return parts.length > 0 ? parts.join(' • ').toLowerCase() : 'whole campus';
  };

  const durationHours = advertType === '24h' ? 24 : 168;
  let cost = 1500;
  if (durationHours === 168) cost = 7500;
  else if (durationHours >= 720) cost = 25000;

  const handleStartAd = async () => {
    try {
      setLoading(true);

      const createdAd = await createAdRequest({
        title: headline,
        description: longDesc || shortDesc,
        productPrice: productPrice || undefined,
        advertiserName: user?.username || "",
        advertiserLogo: user?.profileImage || undefined,
        placement: advertType === '24h' ? 'STORY_24H' : 'SPONSORED_GRID',
        mediaUrl: mediaUrl,
        durationHours: durationHours,
        targetUniversities: selectedSchool ? [selectedSchool] : undefined,
        targetFaculties: selectedFaculty ? [selectedFaculty] : undefined,
      });

      const res = await initializePayment({
        type: 'ADVERT_PURCHASE',
        advertDurationHours: durationHours,
        advertId: createdAd.id,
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
      router.dismissAll();
      router.replace('/(tabs)/(advert)/success');
    } catch (error: any) {
      const message = error?.response?.data?.message || 'Payment verification failed';
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
      setCheckoutConfig(null);
    } finally {
      setLoading(false);
    }
  };


  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <AppHeader
        title="ADVERT PAGE"
        titleColor={COLORS.white}
        isGradient={true}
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
        <AppText style={styles.subHeading}>
          {advertType === '24h' ? '24 - HOUR STATUS ADS' : 'Normal Advert'}
        </AppText>

        {advertType === '24h' ? (
          <>
            {/* 24 HOUR STATUS ADS LAYOUT */}
            <AppText style={styles.sectionTitle}>1. Duration</AppText>
            <SimpleBox text="AUTO-SET TO 24 HOUR" />
            <View style={{ height: 16 }} />

            <AppText style={styles.sectionTitle}>2. Budget</AppText>
            <SimpleBox text="TOTAL COST (24 Hours)" />
            <View style={{ height: 16 }} />

            <AppText style={styles.sectionTitle}>3. Budget Optimization</AppText>
            <View style={styles.multiBox}>
              <AppText style={styles.simpleBoxText}>Optimize for views</AppText>
              <AppText style={[styles.simpleBoxText, { marginTop: 8 }]}>Optimize for Click</AppText>
            </View>
            <View style={{ height: 24 }} />

            <AppText style={styles.mainHeading}>4. PREVIEW & PAY</AppText>

            <View style={styles.previewCard}>
              <PreviewMedia url={mediaUrl || ''} />
              <View style={styles.previewContent}>
                <View style={styles.previewHeaderRow}>
                  {user?.profileImage ? (
                    <Image source={{ uri: user.profileImage }} style={styles.previewAvatar} />
                  ) : (
                    <View style={styles.previewAvatar} />
                  )}
                  <AppText style={styles.previewTitle} numberOfLines={1}>
                    {headline || ''}
                  </AppText>
                </View>
                {shortDesc ? (
                  <AppText style={styles.previewDesc}>
                    {shortDesc}
                  </AppText>
                ) : null}
                {productPrice ? (
                  <AppText style={styles.previewPrice}>₦{productPrice}</AppText>
                ) : null}

                <View style={styles.previewBtnRow}>
                  <View style={styles.previewLearnBtn}>
                    <AppText style={styles.previewLearnBtnText}>Learn More</AppText>
                  </View>
                  <View style={styles.previewBuyBtn}>
                    <AppText style={styles.previewBuyBtnText}>Buy</AppText>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.summaryContainer}>
              <AppText style={styles.summaryTitle}>Campaign Summary</AppText>
              <AppText style={styles.summaryText}>Type: {advertType === '24h' ? '24 - hour status ads' : 'Normal Advert'}</AppText>
              <AppText style={styles.summaryText}>Audience: {formatAudience()}</AppText>
              <AppText style={styles.summaryText}>Duration: {advertType === '24h' ? '24 hours' : '1 week'}</AppText>
              <AppText style={styles.summaryText}>Cost: ₦{cost.toLocaleString()}</AppText>
            </View>

            <View style={styles.bottomBtns}>
              <TouchableOpacity style={styles.backBtn} activeOpacity={0.8} onPress={() => router.back()}>
                <AppText style={styles.backBtnText}>BACK</AppText>
              </TouchableOpacity>
              <TouchableOpacity style={styles.nextDarkBtn} activeOpacity={0.8} onPress={handleStartAd}>
                <AppText style={styles.nextDarkBtnText}>NEXT</AppText>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            {/* NORMAL ADVERT LAYOUT */}
            <AppText style={styles.sectionTitle}>Start Date</AppText>
            <NormalPill text={startDate || "Oct 26, 2023"} />
            <View style={{ height: 16 }} />
            <NormalPill text={endDate || "March 26, 2023"} />

            <View style={styles.placementHeaderRow}>
              <AppText style={styles.sectionTitle}>Placement Type</AppText>
            </View>
            <View style={styles.totalBudgetRow}>
              <AppText style={styles.totalBudgetLabel}>Total Budget</AppText>
              <AppText style={styles.loneDailyLabel}>Lone Daily Budget</AppText>
            </View>
            <NormalPill text={`₦${cost.toLocaleString()}`} isOpt={true} />

            <View style={styles.optimizationRow}>
              <AppText style={styles.sectionTitle}>Budget Optimization</AppText>
              <AppText style={styles.optionalLabel}>(Optional)</AppText>
            </View>
            {optimizationOption ? (
              <>
                <NormalPill text={optimizationOption} isOpt={true} />
                <View style={{ height: 16 }} />
              </>
            ) : (
              <>
                <NormalPill text="Optimize for clicks" isOpt={true} />
                <View style={{ height: 16 }} />
                <NormalPill text="Optimize for Impression" isOpt={true} />
                <View style={{ height: 16 }} />
              </>
            )}
            <NormalPill text="Next: Preview & Pay" isOpt={true} />

            <View style={styles.bottomBtns}>
              <TouchableOpacity style={styles.cancelBtn} activeOpacity={0.8} onPress={() => router.back()}>
                <AppText style={styles.cancelBtnText}>CANCEL</AppText>
              </TouchableOpacity>
              <TouchableOpacity style={styles.submitBtn} activeOpacity={0.8} onPress={handleStartAd}>
                <AppText style={styles.submitBtnText}>MAKE PAYMENT</AppText>
              </TouchableOpacity>
            </View>
          </>
        )}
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
    paddingTop: 60,
    paddingBottom: 70,
  },
  mainHeading: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  subHeading: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.grey,
    fontFamily: FONTS.opensan,
    marginBottom: 24,
    textTransform: 'uppercase',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    marginBottom: 8,
  },

  placementHeaderRow: {
    marginTop: 24,
    marginBottom: 4,
  },
  totalBudgetRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  totalBudgetLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    marginRight: 8,
  },
  loneDailyLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.grey,
    fontFamily: FONTS.opensan,
    marginBottom: 1,
  },
  optimizationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 8,
  },
  optionalLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.grey,
    fontFamily: FONTS.opensan,
    marginLeft: 6,
    marginBottom: 7,
  },

  // 24H Simple Box Styles
  multiBox: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  simpleBoxText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
  },
  // Preview Card
  previewCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 16,
    marginBottom: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  previewImage: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#E2E8F0',
  },
  previewContent: {
    padding: 16,
  },
  previewHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  previewAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#5A53FF',
    marginRight: 12,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    flex: 1,
  },
  previewDesc: {
    fontSize: 15,
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    lineHeight: 22,
    marginBottom: 16,
    marginLeft: 48,
  },
  previewPrice: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    marginBottom: 16,
    marginLeft: 48,
  },
  previewBtnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  previewLearnBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: COLORS.black,
    backgroundColor: COLORS.white,
    borderRadius: 6,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 8,
  },
  previewLearnBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
  },
  previewBuyBtn: {
    flex: 1,
    backgroundColor: '#FF0000',
    borderRadius: 6,
    paddingVertical: 12,
    alignItems: 'center',
    marginLeft: 8,
  },
  previewBuyBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.white,
    fontFamily: FONTS.opensan,
  },

  // Summary
  summaryContainer: {
    marginBottom: 24,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    marginBottom: 4,
  },
  summaryText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    marginBottom: 2,
  },

  // Buttons
  bottomBtns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  cancelBtn: {
    width: '48%',
    backgroundColor: COLORS.blueLightest,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelBtnText: {
    color: COLORS.black,
    fontSize: 12,
    fontWeight: '800',
    fontFamily: FONTS.opensan,
  },
  submitBtn: {
    width: '48%',
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitBtnText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
    fontFamily: FONTS.opensan,
  },
  backBtn: {
    width: '48%',
    backgroundColor: '#C5C9FF',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  backBtnText: {
    color: COLORS.black,
    fontSize: 12,
    fontWeight: '800',
    fontFamily: FONTS.opensan,
  },
  nextDarkBtn: {
    width: '48%',
    backgroundColor: '#16192B',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextDarkBtnText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
    fontFamily: FONTS.opensan,
  },
});
