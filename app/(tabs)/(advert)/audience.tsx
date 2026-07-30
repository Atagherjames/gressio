import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { getFacultyIcon } from '@/constants/icons';
import { useAuthStore } from '@/store/auth';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

export default function AudiencePlacement() {
  const router = useRouter();
  const { user } = useAuthStore();

  const [dataOptions, setDataOptions] = useState<{
    CAMPUSES: string[];
    FACULTIES: string[];
    DEPARTMENTS: string[];
    NIGERIAN_STATES: string[];
  }>({ CAMPUSES: [], FACULTIES: [], DEPARTMENTS: [], NIGERIAN_STATES: [] });
  const [loadingOptions, setLoadingOptions] = useState(true);

  useEffect(() => {
    // Delay loading the heavy JSON and rendering the lists until after the screen mounts
    // to prevent navigation lag.
    const timer = setTimeout(() => {
      const options = require('@/assets/data/filterOptions.json');
      setDataOptions(options);
      setLoadingOptions(false);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  const [selectedFaculty, setSelectedFaculty] = useState<string>('ALL');
  const [selectedDept, setSelectedDept] = useState<string>('ALL');
  const [selectedCampus, setSelectedCampus] = useState<string>('ALL');
  const [selectedState, setSelectedState] = useState<string>('ALL');
  const [isStateModalVisible, setIsStateModalVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<string>('NIGERIA');
  const [isCountryModalVisible, setIsCountryModalVisible] = useState(false);

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <Spinner visible={loadingOptions} color={COLORS.primary} />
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

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <AppText style={styles.mainHeading}>3. AUDIENCE & PLACEMENT</AppText>
        <AppText style={styles.subHeading}>
          Select where you want your advert to appear and who should see it
        </AppText>

        {/* Faculty */}
        <AppText style={styles.sectionTitle}>Faculty</AppText>
        {!loadingOptions && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
            {dataOptions.FACULTIES.map((fac, index) => {
              const isSelected = selectedFaculty === fac;
              return (
                <TouchableOpacity
                  key={`${fac}-${index}`}
                  style={[styles.chipPlain, isSelected && styles.chipPlainActive]}
                  activeOpacity={0.8}
                  onPress={() => setSelectedFaculty(prev => prev === fac ? 'ALL' : fac)}
                >
                  {getFacultyIcon(fac)}
                  <AppText style={[styles.chipPlainText, isSelected && styles.chipPlainTextActive, { marginLeft: 6 }]}>
                    {fac}
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}

        {/* Department */}
        <AppText style={styles.sectionTitle}>Department</AppText>
        {!loadingOptions && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
            {dataOptions.DEPARTMENTS.map((d, index) => {
              const isSelected = selectedDept === d;
              return (
                <TouchableOpacity
                  key={`${d}-${index}`}
                  style={[styles.chipPlain, isSelected && styles.chipPlainActive]}
                  activeOpacity={0.8}
                  onPress={() => setSelectedDept(prev => prev === d ? 'ALL' : d)}
                >
                  <AppText style={[styles.chipPlainText, isSelected && styles.chipTextActive]}>
                    {d}
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}

        {/* Campus */}
        <AppText style={styles.sectionTitle}>Campus</AppText>
        {!loadingOptions && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
            {dataOptions.CAMPUSES.map((c, index) => {
              const isSelected = selectedCampus === c;
              return (
                <TouchableOpacity
                  key={`${c}-${index}`}
                  style={[styles.chipPlain, isSelected && styles.chipPlainActive]}
                  activeOpacity={0.8}
                  onPress={() => setSelectedCampus(prev => prev === c ? 'ALL' : c)}
                >
                  <AppText style={[styles.chipPlainText, isSelected && styles.chipTextActive]}>
                    {c}
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}

        {/* State & Country */}
        <View style={styles.row}>
          <View style={styles.col}>
            <AppText style={styles.sectionTitle}>State</AppText>
            <TouchableOpacity
              style={styles.selectorBtn}
              activeOpacity={0.8}
              onPress={() => setIsStateModalVisible(true)}
            >
              <AppText style={styles.selectorText}>
                {selectedState === 'ALL' ? 'Choose State' : selectedState}
              </AppText>
              <Ionicons name="chevron-down" size={16} color={COLORS.black} />
            </TouchableOpacity>
          </View>

          <View style={styles.col}>
            <AppText style={styles.sectionTitle}>Country</AppText>
            <TouchableOpacity
              style={styles.selectorBtn}
              activeOpacity={0.8}
              onPress={() => setIsCountryModalVisible(true)}
            >
              <AppText style={styles.selectorText}>{selectedCountry}</AppText>
              <Ionicons name="chevron-down" size={16} color={COLORS.black} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Spacer */}
        <View style={{ height: 60 }} />

        {/* Buttons */}
        <View style={styles.bottomBtns}>
          <TouchableOpacity
            style={styles.cancelBtn}
            activeOpacity={0.8}
            onPress={() => router.back()}
          >
            <AppText style={styles.cancelBtnText}>CANCEL</AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.submitBtn}
            activeOpacity={0.8}
            onPress={() => router.push('/(advert)/budget')}
          >
            <AppText style={styles.submitBtnText}>SUBMIT</AppText>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* State Selector Modal */}
      <Modal visible={isStateModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <AppText style={styles.modalTitle}>Select State</AppText>
              <TouchableOpacity onPress={() => setIsStateModalVisible(false)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Ionicons name="close" size={24} color={COLORS.black} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={dataOptions.NIGERIAN_STATES}
              keyExtractor={(item, index) => `${item}-${index}`}
              renderItem={({ item }: { item: string }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setSelectedState(prev => prev === item ? 'ALL' : item);
                    setIsStateModalVisible(false);
                  }}
                >
                  <AppText style={[styles.modalItemText, selectedState === item && styles.modalItemTextActive]}>
                    {item}
                  </AppText>
                  {selectedState === item && <Ionicons name="checkmark" size={20} color={COLORS.blue} />}
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

      {/* Country Selector Modal */}
      <Modal visible={isCountryModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <AppText style={styles.modalTitle}>Select Country</AppText>
              <TouchableOpacity onPress={() => setIsCountryModalVisible(false)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Ionicons name="close" size={24} color={COLORS.black} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={['NIGERIA']}
              keyExtractor={(item) => item}
              renderItem={({ item }: { item: string }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setSelectedCountry(item);
                    setIsCountryModalVisible(false);
                  }}
                >
                  <AppText style={[styles.modalItemText, selectedCountry === item && styles.modalItemTextActive]}>
                    {item}
                  </AppText>
                  {selectedCountry === item && <Ionicons name="checkmark" size={20} color={COLORS.blue} />}
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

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
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    marginBottom: 4,
  },
  subHeading: {
    fontSize: 11,
    color: '#333',
    fontFamily: FONTS.opensan,
    marginBottom: 24,
    lineHeight: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    marginBottom: 10,
    marginTop: 6,
  },
  chipRow: {
    paddingBottom: 16,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  chipActive: {
    backgroundColor: COLORS.primary, // dark blue/black
    borderColor: COLORS.primary,
  },
  chipIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  chipText: {
    fontSize: 13,
    color: COLORS.black,
    fontFamily: FONTS.opensan,
  },
  chipTextActive: {
    color: COLORS.white,
  },
  chipPlain: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minWidth: 80,
    alignItems: 'center',
    flexDirection: 'row',
  },
  chipPlainActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipPlainText: {
    fontSize: 13,
    color: COLORS.black,
    fontFamily: FONTS.opensan,
  },
  chipPlainTextActive: {
    color: COLORS.white,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  col: {
    width: '48%',
  },
  selectorBtn: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  selectorText: {
    fontSize: 12,
    color: COLORS.grey,
    fontFamily: FONTS.opensan,
  },
  bottomBtns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cancelBtn: {
    width: '48%',
    backgroundColor: COLORS.blueLightest,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelBtnText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
  },
  submitBtn: {
    width: '48%',
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitBtnText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '70%',
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
  },
  modalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modalItemText: {
    fontSize: 14,
    color: COLORS.black,
    fontFamily: FONTS.opensan,
  },
  modalItemTextActive: {
    color: COLORS.blue,
    fontWeight: '700',
  },
});
