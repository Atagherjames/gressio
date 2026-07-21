// app/space/notes/index.tsx
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import AppText from '@/components/ui/AppText';

import { NoteType } from '@/types/screen';
import Bulb from '@/assets/images/icons/bulb.svg';
import Cart from '@/assets/images/icons/cart.svg';
import ClipBoardList from '@/assets/images/icons/clipboard-list.svg';
import ClipBoard from '@/assets/images/icons/clipboard.svg';
import Goals from '@/assets/images/icons/sparkles.svg';


const NOTE_TYPES: NoteType[] = [
  {
    id: 'idea',
    title: 'Interesting Idea',
    subtitle: 'Use free text area, feel free to write it all',
    bg: '#6A3EA1',
    icon: <Bulb width={24} height={24} color="#FFFFFF" />,
    screen: '/space/completednotes',
  },
  {
    id: 'buying',
    title: 'Buying Something',
    subtitle: 'Use checklist, so you won’t miss anything',
    bg: '#60D889',
    icon: <Cart width={24} height={24} color="#FFFFFF" />,
    screen: '/space/completednotes',
  },
  {
    id: 'goals',
    title: 'Goals',
    subtitle: 'Near/future goals, notes and keep focus',
    bg: '#F8C715',
    icon: <Goals width={24} height={24} color="#FFFFFF" />,
    screen: '/space/completednotes',
  },
  {
    id: 'guidance',
    title: 'Guidance',
    subtitle: 'Create guidance for routine activities',
    bg: '#CE3A54',
    icon: <ClipBoardList width={24} height={24} color="#FFFFFF" />,
    screen: '/space/completednotes',
  },
  {
    id: 'routine',
    title: 'Routine Tasks',
    subtitle: 'Checklist with sub‑checklist',
    bg: '#DEDC52',
    icon: <ClipBoard width={24} height={24} color="#FFFFFF" />,
    screen: '/space/completednotes',
  },
];

const TAB_BAR_HEIGHT = 90;

const Index = () => {
  const handleCreateQuick = () => {
    // router.push('/space/notes/create');
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        title="New Notes"
        backgroundColor={COLORS.white}
        titleColor="#312E3F"
        left={
          <TouchableOpacity
            style={{ flexDirection: 'row', alignItems: 'center' }}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={20} color="#6A3EA1" />
            <AppText
              style={{
                marginLeft: 2,
                fontSize: 14,
                fontWeight: '600',
                color: '#6A3EA1',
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
          <AppText style={styles.heading}>What Do You Want to Note?</AppText>

          {NOTE_TYPES.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[styles.noteCard, { backgroundColor: item.bg }]}
              activeOpacity={0.9}
              onPress={() => item.screen && router.push(item.screen as any)}
            >
              <View style={styles.noteCardLeft}>
                <View style={styles.noteIconCircle}>{item.icon}</View>

                <View style={styles.noteTextBlock}>
                  <AppText style={styles.noteTitle}>{item.title}</AppText>
                  <AppText style={styles.noteSubtitle}>{item.subtitle}</AppText>
                </View>
              </View>
            </TouchableOpacity>
          ))}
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
    paddingTop: 30,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: 'rgba(0, 0, 0, 1)',
    marginBottom: 20,
    fontFamily: FONTS.opensan,
  },

  noteCard: {
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  noteCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  noteIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  noteTextBlock: {
    flex: 1,
  },
  noteTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    fontFamily: FONTS.opensan,
  },
  noteSubtitle: {
    fontSize: 12,
    color: '#EFE9F7',
    fontFamily: FONTS.opensan,
  },

  fab: {
    position: 'absolute',
    right: 24,
    bottom: TAB_BAR_HEIGHT + 20,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#BFC3FF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  fabPlus: {
    fontSize: 30,
    color: '#0D0D0D',
    fontWeight: '700',
  },
});

export default Index;
