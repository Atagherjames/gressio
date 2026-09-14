// app/space/category/[category].tsx
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useNotes, useUpdateNote } from '@/hooks/useSpace';
import { Ionicons } from '@expo/vector-icons';
import Checkbox from 'expo-checkbox';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import NoteCard from '@/components/notes/NoteCard';

const TAB_BAR_HEIGHT = 90;

const CategoryNotes = () => {
  const { category } = useLocalSearchParams();
  const categoryStr = Array.isArray(category) ? category[0] : category;
  const decodedCategory = categoryStr ? decodeURIComponent(categoryStr) : 'Notes';

  const { data: notes, isLoading } = useNotes();
  const { mutate: updateNote } = useUpdateNote();
  const notesList = notes || [];

  // Filter notes based on category
  const filteredNotes = notesList.filter((n: any) => n.type === decodedCategory);

  const handleToggleItem = (noteId: string, itemIndex: number) => {
    const noteToUpdate = filteredNotes.find((n: any) => n.id === noteId);
    if (!noteToUpdate) return;

    let parsedContent = noteToUpdate.content;
    if (typeof parsedContent === 'string') {
      try { parsedContent = JSON.parse(parsedContent); } catch (e) {}
    }

    if (parsedContent?.isChecklist && Array.isArray(parsedContent.checklist)) {
      const newChecklist = [...parsedContent.checklist];
      const item = newChecklist[itemIndex];
      const isChecked = typeof item === 'string' ? false : !!item.checked;
      
      newChecklist[itemIndex] = {
        text: typeof item === 'string' ? item : (item.text || ''),
        checked: !isChecked
      };

      const payload = {
        content: {
          ...parsedContent,
          checklist: newChecklist
        }
      };

      updateNote({ id: noteId, payload });
    }
  };

  const handleOpenNote = (id: string) => {
    router.navigate(`/space/${id}`);
  };

  const handleCreateQuick = () => {
    router.navigate({
      pathname: '/space/notes/create',
      params: { category: decodedCategory },
    });
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        backgroundColor={COLORS.purpleDark}
        left={
          <TouchableOpacity
            style={{ flexDirection: 'row', alignItems: 'center' }}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={20} color={COLORS.white} />
            <AppText
              style={{
                marginLeft: 2,
                fontSize: 14,
                fontWeight: '600',
                color: COLORS.white,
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
            <AppText style={styles.heroTitle}>{decodedCategory}</AppText>
            <AppText style={styles.heroSubtitle}>
              You have successfully finished {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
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
            <Spinner visible={isLoading} color={COLORS.purpleDark} />
            {!isLoading && filteredNotes.length === 0 ? (
              <View style={{ alignItems: 'center', width: '100%', paddingVertical: 40 }}>
                <Ionicons name="document-text-outline" size={60} color={COLORS.greyBorder} />
                <AppText style={{ color: COLORS.greyDark, marginTop: 12, fontFamily: FONTS.opensan }}>
                  No notes in this category yet.
                </AppText>
              </View>
            ) : (
              filteredNotes.map((note: any) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onToggleItem={handleToggleItem}
                  onOpenNote={handleOpenNote}
                />
              ))
            )}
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
    backgroundColor: COLORS.purpleDark,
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
    color: COLORS.white,
    marginBottom: 4,
    fontFamily: FONTS.opensan,
  },
  heroSubtitle: {
    fontSize: 13,
    color: COLORS.blueLighter,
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
export default CategoryNotes;
