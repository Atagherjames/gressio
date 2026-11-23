import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Sharing from 'expo-sharing';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { DocumentHeaderProps } from '@/types/document';

export const DocumentHeader: React.FC<DocumentHeaderProps> = ({
  title,
  extension,
  uri,
  onBack,
}) => {
  const displayTitle = title ? decodeURIComponent(title) : 'Document';
  const displayBadge = (extension || 'PDF').toUpperCase();

  const handleShare = async () => {
    if (!uri) return;
    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (isAvailable) {
        await Sharing.shareAsync(uri);
      }
    } catch (err) {
      console.warn('[DocumentHeader] Sharing not completed:', err);
    }
  };

  return (
    <View style={styles.header}>
      <TouchableOpacity
        onPress={onBack}
        style={styles.backButton}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        <Ionicons name="arrow-back" size={24} color={COLORS.black} />
      </TouchableOpacity>

      <View style={styles.titleContainer}>
        <AppText style={styles.title} numberOfLines={1}>
          {displayTitle}
        </AppText>
        <View style={styles.badge}>
          <AppText style={styles.badgeText}>{displayBadge}</AppText>
        </View>
      </View>

      {!!uri && (
        <TouchableOpacity
          onPress={handleShare}
          style={styles.actionButton}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Ionicons name="share-outline" size={22} color={COLORS.black} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.greyLight,
    elevation: 2,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  backButton: {
    marginRight: 10,
    padding: 4,
  },
  titleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.black,
    flexShrink: 1,
  },
  badge: {
    backgroundColor: COLORS.modalBg,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.bluePurple,
  },
  actionButton: {
    marginLeft: 10,
    padding: 6,
  },
});
