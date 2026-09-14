import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { ClipRightSidebarProps } from '@/types/clips';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

export default function ClipRightSidebar({
  liked,
  likeCount,
  commentCount,
  shareCount,
  onLike,
  onComment,
  onShare,
  onDownload,
  bottomPadding = 0,
}: ClipRightSidebarProps) {
  return (
    <View style={[styles.rightSidebar, { bottom: 120 + bottomPadding }]}>
      <TouchableOpacity style={styles.sideAction} onPress={onLike}>
        <Ionicons
          name={liked ? 'heart' : 'heart-outline'}
          size={28}
          color={liked ? '#FF4D4D' : COLORS.white}
        />
        <AppText style={styles.sideActionCount}>{likeCount}</AppText>
      </TouchableOpacity>

      <TouchableOpacity style={styles.sideAction} onPress={onComment}>
        <Ionicons name="chatbubble-ellipses" size={26} color={COLORS.white} />
        <AppText style={styles.sideActionCount}>{commentCount}</AppText>
      </TouchableOpacity>

      <TouchableOpacity style={styles.sideAction} onPress={onShare}>
        <Ionicons name="arrow-redo" size={26} color={COLORS.white} />
        <AppText style={styles.sideActionCount}>{shareCount}</AppText>
      </TouchableOpacity>

      <TouchableOpacity style={styles.sideAction} onPress={onDownload}>
        <Ionicons name="download" size={26} color={COLORS.white} />
        <AppText style={styles.sideActionCount}>Save</AppText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  rightSidebar: {
    position: 'absolute',
    right: 16,
    bottom: 140,
    alignItems: 'center',
    gap: 20,
    zIndex: 20,
  },
  sideAction: {
    alignItems: 'center',
    gap: 4,
  },
  sideActionCount: {
    color: COLORS.white,
    fontSize: 12,
    fontFamily: 'Inter-Bold',
  },
});
