// app/space/notes/summary.tsx
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { finishedNotes } from '@/constants/data';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import Checkbox from 'expo-checkbox';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import AppText from '@/components/ui/AppText';



const TAB_BAR_HEIGHT = 90;

const Index = () => {
  // Track checked state per note id and per item index
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean[]>>(
    {},
  );

  const handleToggleItem = (noteId: string, itemIndex: number) => {
    setCheckedItems(prev => {
      const current = prev[noteId] ?? [];
      const next = [...current];
      next[itemIndex] = !next[itemIndex];
      return { ...prev, [noteId]: next };
    });
  };

  const handleOpenNote = (id: string) => {
    router.push(`/space/[id]`);
  };

  const handleCreateQuick = () => {
    // router.push('/space/notes/create');
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        backgroundColor={'#6A3EA1'}
        left={
          <TouchableOpacity
            style={{ flexDirection: 'row', alignItems: 'center' }}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
            <AppText
              style={{
                marginLeft: 2,
                fontSize: 14,
                fontWeight: '600',
                color: '#FFFFFF',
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
          paddingTop: 30,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Top purple summary section */}
        <View style={styles.heroWrapper}>
          <View style={styles.heroTextBlock}>
            <AppText style={styles.heroTitle}>Amazing Journey!</AppText>
            <AppText style={styles.heroSubtitle}>
              You have successfully finished 5 notes
            </AppText>
          </View>

          <View style={styles.heroIllustration}>
            <Image
              source={require('@/assets/images/Illustration.png')}
              style={styles.heroImage}
              resizeMode="cover"
            />
          </View>
        </View>

        {/* Notes grid */}
        <View style={styles.sectionWrapper}>
          <View style={styles.notesGrid}>
            {finishedNotes.map(note => {
              const isBuyList = note.type === 'Monthly Buy List';

              return (
                <TouchableOpacity
                  key={note.id}
                  style={[
                    styles.noteCard,
                    { backgroundColor: note.cardColor ?? '#FFFFFF' },
                  ]}
                  activeOpacity={0.9}
                  onPress={() => handleOpenNote(note.id)}
                >
                  {/* Header: icon + title */}
                  <View style={styles.cardHeaderRow}>
                    <View style={styles.cardIconCircle}>
                      <Ionicons
                        name={isBuyList ? 'cart-outline' : 'bulb-outline'}
                        size={16}
                        color={isBuyList ? '#0F172A' : '#FACC15'}
                      />
                    </View>
                    <AppText style={styles.cardTitle} numberOfLines={2}>
                      {note.title}
                    </AppText>
                  </View>

                  {/* Body */}
                  {note.withImage ? (
                    <View style={styles.cardImageBlock}>
                      <Image
                        source={require('@/assets/images/courseone.jpg')}
                        style={styles.cardImage}
                        resizeMode="cover"
                      />
                      <AppText style={styles.cardBody} numberOfLines={3}>
                        {note.description}
                      </AppText>
                    </View>
                  ) : note.checklist ? (
                    <View style={styles.cardChecklistBlock}>
                      {note.checklist.map((item, index) => {
                        const isChecked =
                          checkedItems[note.id]?.[index] ?? false;

                        return (
                          <View
                            style={styles.checkRow}
                            key={index.toString()}
                          >
                            <Checkbox
                              style={styles.checkbox}
                              value={isChecked}
                              onValueChange={() =>
                                handleToggleItem(note.id, index)
                              }
                              color={isChecked ? '#6A3EA1' : undefined}
                            />
                            <AppText style={styles.checkText}>{item}</AppText>
                          </View>
                        );
                      })}
                    </View>
                  ) : (
                    <AppText style={styles.cardBody} numberOfLines={4}>
                      {note.description}
                    </AppText>
                  )}

                  {/* Footer: inside the card, flush bottom */}
                  <View style={styles.cardFooterRow}>
                    <View
                      style={[
                        styles.cardFooterTag,
                        { backgroundColor: note.footerColor },
                      ]}
                    >
                      <AppText style={styles.cardFooterText}>{note.type}</AppText>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Floating add button */}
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
  heroWrapper: {
    backgroundColor: '#6A3EA1',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroTextBlock: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    fontFamily: FONTS.opensan,
  },
  heroSubtitle: {
    fontSize: 13,
    color: '#E9D9FF',
    fontFamily: FONTS.opensan,
  },
  heroIllustration: {
    width: 90,
    height: 80,
    marginLeft: 8,
    borderRadius: 16,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },

  sectionWrapper: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  notesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  noteCard: {
    width: '48%',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 0,
    marginBottom: 14,
    overflow: 'hidden',
    flexDirection: 'column',
  },

  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardIconCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  cardTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: '#1F1B2E',
    fontFamily: FONTS.opensan,
  },

  cardBody: {
    fontSize: 11,
    lineHeight: 15,
    color: '#6B647F',
    marginBottom: 10,
    fontFamily: FONTS.opensan,
  },

  cardImageBlock: {
    marginBottom: 10,
  },
  cardImage: {
    width: '100%',
    height: 80,
    borderRadius: 8,
    marginBottom: 4,
  },

  cardChecklistBlock: {
    marginBottom: 4,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  checkbox: {
    width: 14,
    height: 14,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#D4D4D8',
    marginRight: 6,
  },
  checkText: {
    fontSize: 11,
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },

  cardFooterRow: {
    marginTop: 'auto',
    marginLeft: -10,
    marginRight: -10,
  },
  cardFooterTag: {
    width: '100%',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  cardFooterText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1F1B2E',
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
