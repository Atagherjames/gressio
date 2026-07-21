// components/downloads/PdfItem.tsx
import File from '@/assets/images/icons/file2.svg';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '@/components/ui/AppText';
import { Pdf } from '@/types/screen';

type Props = {
  item: Pdf;
  onOpen: () => void;
  onDelete: () => void;
};

const PdfItem: React.FC<Props> = ({ item, onOpen, onDelete }) => (
  <View style={styles.cardWrapper}>
    <View style={styles.pdfCard}>
      {/* ROW 1: top-right delete only */}
      <View style={styles.topDeleteRow}>
        <TouchableOpacity
          style={styles.topDeleteBtn}
          onPress={onDelete}
        >
          <AppText style={styles.topDeleteText}>Art</AppText>
        </TouchableOpacity>
      </View>

      {/* ROW 2: icon + title */}
      <View style={styles.topRow}>
        <File width={40} height={40} />

        <View style={styles.textBlock}>
          <AppText style={styles.pdfCode}>{item.code}</AppText>
          <AppText style={styles.pdfTitle} numberOfLines={2}>
            {item.title}
          </AppText>
        </View>
      </View>

      {/* ROW 3: date left, buttons right */}
      <View style={styles.bottomRow}>
        <AppText style={styles.pdfMeta}>Downloaded: {item.date}</AppText>

        <View style={styles.pdfActions}>
          <TouchableOpacity
            style={[styles.pdfBtn, styles.pdfOpenBtn]}
            onPress={onOpen}
          >
            <AppText style={styles.pdfOpenText}>Open</AppText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.pdfBtn, styles.pdfDeleteBtn]}
            onPress={onDelete}
          >
            <AppText style={styles.pdfDeleteText}>Delete</AppText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  cardWrapper: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 10,
    backgroundColor: '#ECE8FF',
  },
  pdfCard: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 12,
  },

  // ROW 1: delete aligned to top-right
  topDeleteRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  topDeleteBtn: {
    paddingHorizontal: 20,
    paddingVertical: 2,
    borderRadius: 16,
    backgroundColor: '#FB6287',
  },
  topDeleteText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
  },

  // ROW 2: icon + title
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6, 
  },
  textBlock: {
    flex: 1,
    marginLeft: 10,
  },
  pdfCode: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
  pdfTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2B2740',
    marginTop: 2,
    fontFamily: FONTS.opensan,
  },

  // ROW 3: date + bottom buttons
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  pdfMeta: {
    fontSize: 11,
    color: '#8A849F',
    fontFamily: FONTS.opensan,
  },

  pdfActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pdfBtn: {
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'center',
    minWidth: 64,
  },
  pdfOpenBtn: {
    backgroundColor: "#BFC3FF",
  },
  pdfDeleteBtn: {
    backgroundColor: '#BFC3FF',
    marginLeft: 8,
  },
  pdfOpenText: {
    color: '#312E3F',
    fontSize: 11,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
  },
  pdfDeleteText: {
    color: '#312E3F',
    fontSize: 11,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
  },
});

export default PdfItem;
