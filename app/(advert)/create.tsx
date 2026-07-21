import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useAuthStore } from '@/store/auth';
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
import UploadFileModal from '@/components/ui/UploadFileModal';

export default function Index() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [advertType, setAdvertType] = useState<'24h' | 'campaign'>('24h');
  const [headline, setHeadline] = useState('');
  const [shortDesc, setShortDesc] = useState('');
  const [longDesc, setLongDesc] = useState('');
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');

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

      <KeyboardAwareScrollView
        bottomOffset={20}
        contentContainerStyle={[styles.content, { flexGrow: 1 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <AppText style={styles.mainHeading}>BOOST YOUR{'\n'}REACH INSTANTLY</AppText>
        <AppText style={styles.subHeading}>
          CHOOSE HOW LONG YOUR ADS RUN - QUICK 24 HOUR STATUS ADS OR A LONGER ADS CAMPAIGN
        </AppText>

        <AppText style={styles.sectionTitle}>1. CHOOSE ADVERTS TYPE</AppText>

        <View style={styles.typeCardsRow}>
          {/* Card 1: 24h */}
          <TouchableOpacity
            style={[styles.typeCard, advertType == '24h' && styles.typeCardActive]}
            activeOpacity={0.8}
            onPress={() => setAdvertType('24h')}
          >
            <View style={styles.cardHeader}>
              <AppText style={styles.cardTitle}>
                24 HOUR STATUS ADS
              </AppText>
            </View>
            <View style={[styles.cardBody, styles.cardBodyActive]}>
              <AppText style={[styles.cardDesc, styles.cardDescActive]}>
                PERFECT FOR FLASH SALES, EVENTS, OR URGENT NOTICES. YOUR AD STYLE LIVE FOR 24 HOURS, LIKE STORY/STATUS
              </AppText>
            </View>
          </TouchableOpacity>

          {/* Card 2: Campaign */}
          <TouchableOpacity
            style={[styles.typeCard, advertType === 'campaign' && styles.typeCardActive]}
            activeOpacity={0.8}
            onPress={() => setAdvertType('campaign')}
          >
            <View style={styles.cardHeader}>
              <AppText style={styles.cardTitle}>
                NORMAL CAMPAIGN
              </AppText>
            </View>
            <View style={[styles.cardBody, styles.cardBodyInactive]}>
              <AppText style={styles.cardDesc}>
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
          onChangeText={setHeadline}
          maxLength={40}
        />

        <AppText style={styles.inputLabel}>SHORT DESCRIPTION</AppText>
        <CustomInput
          placeholder="Short message or offer (max 50 character)"
          value={shortDesc}
          onChangeText={setShortDesc}
          maxLength={50}
        />

        <AppText style={styles.inputLabel}>LONGER DESCRIPTION (optional)</AppText>
        <CustomInput
          placeholder="Description (max 100 character)"
          value={longDesc}
          onChangeText={setLongDesc}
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

        <TouchableOpacity
          style={styles.nextBtn}
          activeOpacity={0.8}
          onPress={() => router.push('/(advert)/audience')}
        >
          <AppText style={styles.nextBtnText}>NEXT</AppText>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </KeyboardAwareScrollView>

      <UploadFileModal
        isVisible={isUploadModalVisible}
        onClose={() => setIsUploadModalVisible(false)}
        folderPath="ADVERTS"
        title="UPLOAD ADVERT MEDIA"
        dropzoneTitle="TAP TO CHOOSE FILE"
        onUploadSuccess={(url, fileName) => {
          setUploadedFileName(fileName || '');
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
    paddingHorizontal: 16,
    paddingTop: 68,
    paddingBottom: 40,
  },
  mainHeading: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.darkSlate,
    fontFamily: FONTS.opensan,
    lineHeight: 34,
  },
  subHeading: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.grey,
    fontFamily: FONTS.opensan,
    marginTop: 8,
    lineHeight: 14,
    marginBottom: 24,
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
    color: COLORS.darkSlate || '#1E293B',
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
    color: COLORS.darkSlate || '#1E293B',
    lineHeight: 13,
  },
  cardDescActive: {
    color: COLORS.white,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.darkSlate || '#1E293B',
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
  nextBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  nextBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
    letterSpacing: 1,
  },
});
