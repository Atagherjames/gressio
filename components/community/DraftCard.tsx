import React from 'react';
import { View, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';

export interface DraftPost {
  text: string;
  imageUrls: string[];
}

interface DraftCardProps {
  draft: DraftPost;
  userAvatar: any;
  username: string;
  handle: string;
  onRemove: () => void;
}

export const DraftCard: React.FC<DraftCardProps> = ({ draft, userAvatar, username, handle, onRemove }) => (
  <View style={styles.draftContainer}>
    <View style={styles.userInfoRow}>
      <Image source={userAvatar} style={styles.avatar} />
      <View style={{ flex: 1 }}>
        <AppText style={styles.username}>{username}</AppText>
        <AppText style={styles.handle}>@{handle}</AppText>
      </View>
      <TouchableOpacity onPress={onRemove} style={styles.moreIcon}>
        <Ionicons name="close-circle" size={20} color={COLORS.greyDark} />
      </TouchableOpacity>
    </View>
    <AppText style={styles.draftText}>{draft.text}</AppText>
    {draft.imageUrls.length > 0 && (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imagesContainer}>
        {draft.imageUrls.map((uri, idx) => (
          <Image key={idx} source={{ uri }} style={styles.previewImage} />
        ))}
      </ScrollView>
    )}
  </View>
);

const styles = StyleSheet.create({
  draftContainer: { marginBottom: 24, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  userInfoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  username: { fontFamily: 'Inter-Bold', fontSize: 14, color: COLORS.primary },
  handle: { fontSize: 12, color: COLORS.greyDark },
  moreIcon: { padding: 4 },
  draftText: { fontSize: 16, fontFamily: 'Inter-Bold', color: COLORS.primary, lineHeight: 24 },
  imagesContainer: { marginTop: 12 },
  previewImage: { width: 110, height: 110, borderRadius: 10 },
});
