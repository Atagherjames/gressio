import CreateAdvert from '@/components/icons/CreateAdvert';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import UploadFileModal from '@/components/ui/UploadFileModal';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useAdvertStore } from '@/store/advertStore';
import { useAuthStore } from '@/store/auth';
import * as Burnt from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

export default function Index() {
  const router = useRouter();
  const { user } = useAuthStore();

  const { advertType, headline, shortDesc, longDesc, productPrice, uploadedFileName, mediaUrl, setAdvertData } = useAdvertStore();
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);

  const handleNext = () => {
    if (!advertType) {
      Burnt.toast({ title: 'Error', message: 'Please select an advert type', preset: 'error', duration: 3 });
      return;
    }
    if (!headline || headline.trim() === '') {
      Burnt.toast({ title: 'Error', message: 'Please enter a headline', preset: 'error', duration: 3 });
      return;
    }
    if (!shortDesc || shortDesc.trim() === '') {
      Burnt.toast({ title: 'Error', message: 'Please enter a short description', preset: 'error', duration: 3 });
      return;
    }
    if (!mediaUrl) {
      Burnt.toast({ title: 'Error', message: 'Please upload an image or video', preset: 'error', duration: 3 });
      return;
    }
    router.navigate('/(tabs)/(advert)/audience');
  };

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <AppHeader
        title="ADVERT PAGE"
        titleColor={COLORS.white}
        isGradient
        right={
          <View style={styles.headerCircle}>
            {user?.profileImage ? (
              <Image source={{ uri: user.profileImage }} style={styles.headerProfileImg} />
            ) : null}
          </View>
        }
      />

      <KeyboardAwareScrollView
        bottomOffset={20}
        contentContainerStyle={[styles.content, { flexGrow: 1, paddingHorizontal: 0 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.bannerContainer}>
          <CreateAdvert width="100%" height="100%" preserveAspectRatio="xMidYMid slice" />
        </View>

        <View style={styles.formContainer}>

          <AppText style={styles.sectionTitle}>1. CHOOSE ADVERTS TYPE</AppText>

          <View style={styles.typeCardsRow}>
            {/* Card 1: 24h */}
            <TouchableOpacity
              style={[styles.typeCard, advertType == '24h' && styles.typeCardActive]}
              activeOpacity={0.8}
              onPress={() => setAdvertData({ advertType: '24h' })}
            >
              <View style={styles.cardHeader}>
                <AppText style={styles.cardTitle}>
                  24 HOUR STATUS ADS
                </AppText>
              </View>
              <View style={[styles.cardBody, advertType === '24h' ? styles.cardBodyActive : styles.cardBodyInactive]}>
                <AppText style={[styles.cardDesc, advertType === '24h' && styles.cardDescActive]}>
                  PERFECT FOR FLASH SALES, EVENTS, OR URGENT NOTICES. YOUR AD STYLE LIVE FOR 24 HOURS, LIKE STORY/STATUS
                </AppText>
              </View>
            </TouchableOpacity>

            {/* Card 2: Campaign */}
            <TouchableOpacity
              style={[styles.typeCard, advertType === 'campaign' && styles.typeCardActive]}
              activeOpacity={0.8}
              onPress={() => setAdvertData({ advertType: 'campaign' })}
            >
              <View style={styles.cardHeader}>
                <AppText style={styles.cardTitle}>
                  NORMAL CAMPAIGN
                </AppText>
              </View>
              <View style={[styles.cardBody, advertType === 'campaign' ? styles.cardBodyActive : styles.cardBodyInactive]}>
                <AppText style={[styles.cardDesc, advertType === 'campaign' && styles.cardDescActive]}>
                  RUN YOUR ADS FOR MULTIPLE DAYS, WEEKS, MONTH OR EVEN YEARLY FOR STEADY EXPOSURE
                </AppText>
              </View>
            </TouchableOpacity>
          </View>

          <AppText style={[styles.sectionTitle, { marginTop: 24 }]}>2. AD DETAILS</AppText>

          <AppText style={styles.inputLabel}>HEADLINE</AppText>
          <CustomInput
            placeholder="Catchy Title (max 40 character)"
            value={headline}
            onChangeText={(val) => setAdvertData({ headline: val })}
            maxLength={40}
          />

          <AppText style={styles.inputLabel}>SHORT DESCRIPTION</AppText>
          <CustomInput
            placeholder="Short message or offer (max 50 character)"
            value={shortDesc}
            onChangeText={(val) => setAdvertData({ shortDesc: val })}
            maxLength={50}
          />

          <AppText style={styles.inputLabel}>PRODUCT PRICE (optional)</AppText>
          <CustomInput
            placeholder="e.g. 1000"
            value={productPrice}
            onChangeText={(val) => setAdvertData({ productPrice: val })}
            maxLength={20}
            keyboardType="number-pad"
          />

          <AppText style={styles.inputLabel}>LONGER DESCRIPTION (optional)</AppText>
          <CustomInput
            placeholder="Description (max 100 character)"
            value={longDesc}
            onChangeText={(val) => setAdvertData({ longDesc: val })}
            maxLength={100}
            multiline
          />

          <AppText style={styles.inputLabel}>UPLOAD IMAGE OR VIDEO</AppText>
          <TouchableOpacity style={styles.uploadBtn} activeOpacity={0.8} onPress={() => setIsUploadModalVisible(true)}>
            <AppText style={[styles.uploadBtnText, uploadedFileName ? { color: COLORS.blue } : null]}>
              {uploadedFileName ? `Selected: ${uploadedFileName}` : 'Upload Image or Video'}
            </AppText>
            <Ionicons name={uploadedFileName ? "checkmark-circle" : "cloud-upload-outline"} size={24} color={uploadedFileName ? COLORS.blue : COLORS.red} />
          </TouchableOpacity>

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.cancelBtn}
              activeOpacity={0.8}
              onPress={() => router.back()}
            >
              <AppText style={styles.cancelBtnText}>CANCEL</AppText>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.nextBtnRow}
              activeOpacity={0.8}
              onPress={handleNext}
            >
              <AppText style={styles.nextBtnText}>NEXT</AppText>
            </TouchableOpacity>
          </View>

          <View style={{ height: 40 }} />
        </View>
      </KeyboardAwareScrollView>

      <UploadFileModal
        isVisible={isUploadModalVisible}
        onClose={() => setIsUploadModalVisible(false)}
        folderPath="ADVERTS"
        title="UPLOAD ADVERT MEDIA"
        dropzoneTitle="TAP TO CHOOSE FILE"
        onUploadSuccess={(url, fileName) => {
          setAdvertData({ uploadedFileName: fileName || '', mediaUrl: url });
          setIsUploadModalVisible(false);
        }}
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
    paddingTop: 0,
    paddingBottom: 70,
  },
  bannerContainer: {
    width: '100%',
    aspectRatio: 360 / 139,
    position: 'relative',
    overflow: 'hidden',
    marginTop: 40,
    marginBottom: 24,
  },
  formContainer: {
    paddingHorizontal: 16,
  },
  mainHeading: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    lineHeight: 34,
  },
  subHeading: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    marginTop: 8,
    lineHeight: 14,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.darkSlate,
    fontFamily: FONTS.opensan,
    marginBottom: 12,
  },
  typeCardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  typeCard: {
    width: '48%',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  typeCardActive: {
    borderColor: COLORS.blue,
    borderWidth: 2,
  },
  cardHeader: {
    backgroundColor: COLORS.white,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 11,
    fontWeight: '800',
    fontFamily: FONTS.opensan,
    color: COLORS.darkSlate,
    textAlign: 'center',
  },
  cardBody: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    minHeight: 90,
    width: "100%"
  },
  cardBodyInactive: {
    backgroundColor: COLORS.blueLighter,
  },
  cardBodyActive: {
    backgroundColor: COLORS.blueLight,
  },
  cardDesc: {
    fontSize: 9,
    fontWeight: '600',
    textAlign: 'center',
    fontFamily: FONTS.opensan,
    color: COLORS.darkSlate,
    lineHeight: 13,
  },
  cardDescActive: {
    color: COLORS.white,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.darkSlate,
    fontFamily: FONTS.opensan,
    marginBottom: 6,
    marginTop: 14,
  },
  uploadBtn: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  uploadBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.red,
    fontFamily: FONTS.opensan,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#B2B6FC',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 8,
  },
  cancelBtnText: {
    color: '#1E293B',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
    letterSpacing: 1,
  },
  nextBtnRow: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginLeft: 8,
  },
  nextBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
    letterSpacing: 1,
  },
});
