// app/space/notes/index.tsx
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useNotes } from '@/hooks/useSpace';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

import CategoryCard from '@/components/notes/CategoryCard';
import EmptyNotesState from '@/components/notes/EmptyNotesState';
import { getCategoryStyling } from '@/utils/notesStyling';

const TAB_BAR_HEIGHT = 90;

const Index = () => {
  const { data: notes, isLoading } = useNotes();
  const notesList = notes || [];

  const dynamicCategories = useMemo(() => {
    if (!notesList.length) return [];
    const uniqueTypes = Array.from(new Set(notesList.map((n: any) => n.type || 'Note')));
    return uniqueTypes.map(type => {
      const typeStr = type as string;
      const count = notesList.filter((n: any) => n.type === typeStr).length;
      const styling = getCategoryStyling(typeStr);
      return {
        id: typeStr,
        title: typeStr,
        subtitle: `${count} ${count === 1 ? 'note' : 'notes'}`,
        bg: styling.bg,
        icon: styling.icon,
        screen: `/space/category/${encodeURIComponent(typeStr)}`,
      };
    });
  }, [notesList]);

  const handleCreateQuick = () => {
    router.navigate('/space/notes/create');
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        title="New Notes"
        backgroundColor={COLORS.white}
        titleColor={COLORS.textDarkAlt}
        left={
          <TouchableOpacity
            style={{ flexDirection: 'row', alignItems: 'center' }}
            onPress={() => router.back()}
            activeOpacity={0.6}
          >
            <Ionicons name="chevron-back" size={20} color={COLORS.purpleDark} />
            <AppText
              style={{
                marginLeft: 2,
                fontSize: 14,
                fontWeight: '600',
                color: COLORS.purpleDark,
                fontFamily: FONTS.opensan,
              }}
            >
              Back
            </AppText>
          </TouchableOpacity>
        }
      />

      <ScrollView
        style={{ backgroundColor: COLORS.milky }}
        contentContainerStyle={{
          paddingBottom: TAB_BAR_HEIGHT + 40,
          paddingTop: 40,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentWrapper}>
          <Spinner visible={isLoading} color={COLORS.purpleDark} />

          {!isLoading && dynamicCategories.length === 0 ? (
            <EmptyNotesState />
          ) : (
            <>
              <AppText style={styles.heading}>What Do You Want to Notes?</AppText>
              {dynamicCategories.map(item => (
                <CategoryCard key={item.id} item={item} />
              ))}
            </>
          )}
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={handleCreateQuick}
        activeOpacity={0.9}
      >
        <AppText style={styles.fabPlus}>+</AppText>
      </TouchableOpacity>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  contentWrapper: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.pureBlack,
    marginBottom: 20,
    fontFamily: FONTS.opensan,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: TAB_BAR_HEIGHT + 20,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.blueLighter,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: COLORS.pureBlack,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  fabPlus: {
    fontSize: 30,
    color: COLORS.textDarkAlt,
    fontWeight: '700',
  },
});

export default Index;
