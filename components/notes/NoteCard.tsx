import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import Checkbox from 'expo-checkbox';
import React from 'react';
import { StyleSheet, TouchableOpacity, View, Image } from 'react-native';

interface NoteCardProps {
  note: any;
  onToggleItem: (noteId: string, itemIndex: number) => void;
  onOpenNote: (id: string) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onToggleItem, onOpenNote }) => {
  const isBuyList = note.type?.toLowerCase().includes('buy') || note.type?.toLowerCase().includes('cart');
  let checklist: { text: string; checked: boolean }[] = [];
  let textBody = '';

  const parseItem = (p: any) => typeof p === 'string' ? { text: p, checked: false } : { text: p.text || '', checked: !!p.checked };

  if (typeof note.content === 'object' && note.content !== null) {
    if (note.content.isChecklist && Array.isArray(note.content.checklist)) {
      checklist = note.content.checklist.map(parseItem);
    } else {
      textBody = note.content.textBody || '';
    }
  } else if (typeof note.content === 'string') {
    try {
      const parsed = JSON.parse(note.content);
      if (Array.isArray(parsed)) {
        checklist = parsed.map(parseItem);
      } else if (parsed && typeof parsed === 'object') {
        if (parsed.isChecklist && Array.isArray(parsed.checklist)) {
          checklist = parsed.checklist.map(parseItem);
        } else {
          textBody = parsed.textBody || '';
        }
      }
    } catch (e) {
      textBody = note.content;
    }
  }

  return (
    <TouchableOpacity
      style={[
        styles.noteCard,
        { backgroundColor: note.color || COLORS.white },
      ]}
      activeOpacity={0.9}
      onPress={() => onOpenNote(note.id)}
    >
      {/* Header: icon + title */}
      <View style={styles.cardHeaderRow}>
        <View style={styles.cardIconCircle}>
          <Ionicons
            name={isBuyList ? 'cart-outline' : 'bulb-outline'}
            size={16}
            color={isBuyList ? COLORS.pureBlack : COLORS.yellow}
          />
        </View>
        <AppText style={styles.cardTitle} numberOfLines={2}>
          {note.title}
        </AppText>
      </View>

      {/* Cover Image */}
      {note.coverImage ? (
        <Image 
          source={{ uri: note.coverImage }} 
          style={styles.cardImage} 
          resizeMode="cover" 
        />
      ) : null}

      {/* Body */}
      {checklist.length > 0 ? (
        <View style={styles.cardChecklistBlock}>
          {checklist.map((item, index) => {
            const isChecked = item.checked;
            return (
              <View style={styles.checkRow} key={index.toString()}>
                <Checkbox
                  style={styles.checkbox}
                  value={isChecked}
                  onValueChange={() => onToggleItem(note.id, index)}
                  color={isChecked ? COLORS.purpleDark : undefined}
                />
                <AppText style={styles.checkText}>{item.text}</AppText>
              </View>
            );
          })}
        </View>
      ) : (
        <AppText style={styles.cardBody} numberOfLines={4}>
          {textBody}
        </AppText>
      )}

      {/* Footer */}
      <View style={styles.cardFooterRow}>
        <View style={[styles.cardFooterTag, { backgroundColor: COLORS.greyBg }]}>
          <AppText style={styles.cardFooterText}>{note.tag || 'Note'}</AppText>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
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
  cardImage: {
    width: '100%',
    height: 120,
    borderRadius: 6,
    marginBottom: 10,
    backgroundColor: COLORS.greyBg,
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
    color: COLORS.textDarkAlt,
    fontFamily: FONTS.opensan,
  },
  cardBody: {
    fontSize: 11,
    lineHeight: 15,
    color: COLORS.greyDark,
    marginBottom: 10,
    fontFamily: FONTS.opensan,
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
    borderColor: COLORS.greyBorder,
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
    color: COLORS.textDarkAlt,
    fontFamily: FONTS.opensan,
  },
});

export default NoteCard;
