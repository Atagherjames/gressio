// app/space/notes/summary.tsx (or similar route)
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { finishedNotes } from '@/constants/data';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const TAB_BAR_HEIGHT = 90;

const Index = () => {
  const handleOpenNote = (id: string) => {
    // router.push(`/space/notes/detail/${id}`);
  };

  const handleCreateQuick = () => {
    // router.push('/space/notes/create');
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        backgroundColor={"#6A3EA1"}
        left={
          <TouchableOpacity
            style={{ flexDirection: 'row', alignItems: 'center' }}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
            <Text
              style={{
                marginLeft: 2,
                fontSize: 14,
                fontWeight: '600',
                color: '#FFFFFF',
                fontFamily: FONTS.opensan,
              }}
            >
              Back
            </Text>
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
            <Text style={styles.heroTitle}>Amazing Journey!</Text>
            <Text style={styles.heroSubtitle}>
              You have successfully finished 5 notes
            </Text>
          </View>

          {/* Illustration placeholder */}
          <View style={styles.heroIllustration}>
          <Image
                      source={require('@/assets/images/Illustration.png')}
                      style={styles.cardImage}
                      resizeMode="cover"
            
                    />
          </View>
        </View>

        {/* Notes grid */}
        <View style={styles.sectionWrapper}>
          <View style={styles.notesGrid}>
            {finishedNotes.map(note => (
              <TouchableOpacity
                key={note.id}
                style={styles.noteCard}
                activeOpacity={0.9}
                onPress={() => handleOpenNote(note.id)}
              >
                {/* Header: icon + title */}
                <View style={styles.cardHeaderRow}>
                  <View style={styles.cardIconCircle}>
                    {/* Put Bulb/Cart/etc based on note.type if you want */}
                    <Ionicons
                      name="bulb-outline"
                      size={16}
                      color="#FACC15"
                    />
                  </View>
                  <Text style={styles.cardTitle} numberOfLines={2}>
                    {note.title}
                  </Text>
                </View>

                {/* Body */}
                {note.withImage ? (
                  <View style={styles.cardImageBlock}>
                    <Image
                      source={require('@/assets/images/courseone.jpg')}
                      style={styles.cardImage}
                      resizeMode="cover"
                    />
                    <Text style={styles.cardBody} numberOfLines={3}>
                      {note.description}
                    </Text>
                  </View>
                ) : note.checklist ? (
                  <View style={styles.cardChecklistBlock}>
                    {note.checklist.map((item, index) => (
                      <View style={styles.checkRow} key={index.toString()}>
                        <View style={styles.checkbox} />
                        <Text style={styles.checkText}>{item}</Text>
                      </View>
                    ))}
                  </View>
                ) : (
                  <Text style={styles.cardBody} numberOfLines={4}>
                    {note.description}
                  </Text>
                )}

                {/* Footer tag */}
                <View style={styles.cardFooterTag}>
                  <Text style={styles.cardFooterText}>{note.type}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Floating add button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={handleCreateQuick}
        activeOpacity={0.9}
      >
        <Text style={styles.fabPlus}>+</Text>
      </TouchableOpacity>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  heroWrapper: {
    backgroundColor: "#6A3EA1",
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
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginBottom: 14,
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
    backgroundColor: '#FFF7CC',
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
    marginBottom: 8,
    fontFamily: FONTS.opensan,
  },

  cardImageBlock: {
    marginBottom: 8,
  },
  cardImage: {
    width: '100%',
    height: 80,
    borderRadius: 8,
    marginBottom: 6,
  },

  cardChecklistBlock: {
    marginBottom: 8,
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
    color: '#1F1B2E',
    fontFamily: FONTS.opensan,
  },

  cardFooterTag: {
    marginTop: 2,
    borderRadius: 8,
    backgroundColor: '#F4F4F5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  cardFooterText: {
    fontSize: 10,
    color: '#6B647F',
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
