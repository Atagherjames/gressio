import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import DropdownSelector from '@/components/ui/DropdownSelector';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useAdvertStore } from '@/store/advertStore';
import { useAuthStore } from '@/store/auth';
import * as Burnt from '@/utils/toast';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Image,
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
    const timer = setTimeout(() => {
      const options = require('@/assets/data/filterOptions.json');
      setDataOptions(options);
      setLoadingOptions(false);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  const {
    placementLevel: selectedPlacementLevel,
    selectedState,
    selectedCountry,
    selectedSchool,
    selectedFaculty,
    selectedDept,
    selectedLevel,
    setAdvertData,
  } = useAdvertStore();

  const placementLevels = ['School', 'Faculty', 'Dept.', 'Level'];

  const levelsData = ['100L', '200L', '300L', '400L', '500L', '600L', 'Postgraduate'];

  const showSchool = true;
  const showFaculty = selectedPlacementLevel === 'Faculty' || selectedPlacementLevel === 'Dept.' || selectedPlacementLevel === 'Level';
  const showDept = selectedPlacementLevel === 'Dept.' || selectedPlacementLevel === 'Level';
  const showLevel = selectedPlacementLevel === 'Level';

  const handleNext = () => {
    if (!selectedState) {
      Burnt.toast({ title: 'Error', message: 'Please select a state', preset: 'error', duration: 3 });
      return;
    }
    if (!selectedCountry) {
      Burnt.toast({ title: 'Error', message: 'Please select a country', preset: 'error', duration: 3 });
      return;
    }
    if (!selectedPlacementLevel) {
      Burnt.toast({ title: 'Error', message: 'Please choose an advert placement level', preset: 'error', duration: 3 });
      return;
    }
    if (showSchool && !selectedSchool) {
      Burnt.toast({ title: 'Error', message: 'Please choose a school', preset: 'error', duration: 3 });
      return;
    }
    if (showFaculty && !selectedFaculty) {
      Burnt.toast({ title: 'Error', message: 'Please choose a faculty', preset: 'error', duration: 3 });
      return;
    }
    if (showDept && !selectedDept) {
      Burnt.toast({ title: 'Error', message: 'Please choose a department', preset: 'error', duration: 3 });
      return;
    }
    if (showLevel && !selectedLevel) {
      Burnt.toast({ title: 'Error', message: 'Please choose a level', preset: 'error', duration: 3 });
      return;
    }
    router.navigate('/(tabs)/(advert)/budget');
  };

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <Spinner visible={loadingOptions} color={COLORS.primary} />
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

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <AppText style={styles.mainHeading}>3. AUDIENCE & PLACEMENT</AppText>
        <AppText style={styles.subHeading}>
          Select where you want your advert to appear and who should see it
        </AppText>

        {!loadingOptions && (
          <>
            {/* State & Country Row */}
            <View style={styles.row}>
              <View style={styles.col}>
                <DropdownSelector
                  label="State"
                  placeholder="Choose State"
                  data={dataOptions.NIGERIAN_STATES}
                  value={selectedState}
                  onSelect={(val) => setAdvertData({ selectedState: val })}
                />
              </View>
              <View style={styles.col}>
                <DropdownSelector
                  label="Country"
                  placeholder="Choose Country"
                  data={['NIGERIA']}
                  value={selectedCountry}
                  onSelect={(val) => setAdvertData({ selectedCountry: val })}
                />
              </View>
            </View>

            {/* Placement Level Chips */}
            <AppText style={styles.sectionTitle}>Choose Advert placement Level</AppText>
            <View style={styles.chipsWrap}>
              {placementLevels.map((lvl) => {
                const isActive = selectedPlacementLevel === lvl;
                return (
                  <TouchableOpacity
                    key={lvl}
                    style={[styles.chip, isActive && styles.chipActive]}
                    activeOpacity={0.8}
                    onPress={() => setAdvertData({ placementLevel: lvl as any })}
                  >
                    <AppText style={[styles.chipText, isActive && styles.chipTextActive]}>
                      {lvl}
                    </AppText>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Progressive Selectors */}
            {showSchool && (
              <DropdownSelector
                label="School"
                placeholder="Choose School"
                data={dataOptions.CAMPUSES}
                value={selectedSchool}
                onSelect={(val) => setAdvertData({ selectedSchool: val })}
              />
            )}
            {showFaculty && (
              <DropdownSelector
                label="Faculty"
                placeholder="Choose faculty"
                data={dataOptions.FACULTIES}
                value={selectedFaculty}
                onSelect={(val) => setAdvertData({ selectedFaculty: val })}
              />
            )}
            {showDept && (
              <DropdownSelector
                label="Department"
                placeholder="Choose department"
                data={dataOptions.DEPARTMENTS}
                value={selectedDept}
                onSelect={(val) => setAdvertData({ selectedDept: val })}
              />
            )}
            {showLevel && (
              <DropdownSelector
                label="Level"
                placeholder="Choose level"
                data={levelsData}
                value={selectedLevel}
                onSelect={(val) => setAdvertData({ selectedLevel: val })}
              />
            )}

            {/* Buttons */}
            <View style={styles.bottomBtns}>
              <TouchableOpacity
                style={styles.cancelBtn}
                activeOpacity={0.8}
                onPress={() => router.back()}
              >
                <AppText style={styles.cancelBtnText}>BACK</AppText>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.submitBtn}
                activeOpacity={0.8}
                onPress={handleNext}
              >
                <AppText style={styles.submitBtnText}>NEXT</AppText>
              </TouchableOpacity>
            </View>
          </>
        )}
      </ScrollView>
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
    paddingBottom: 100,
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  col: {
    width: '48%',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  chip: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 10,
  },
  chipActive: {
    backgroundColor: COLORS.blueLightest,
    borderColor: COLORS.blueLightest,
  },
  chipText: {
    fontSize: 13,
    color: COLORS.black,
    fontFamily: FONTS.opensan,
  },
  chipTextActive: {
    color: COLORS.black,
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
    color: COLORS.black,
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
});
