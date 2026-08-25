import { Ionicons } from '@expo/vector-icons';
import RenderHtml from '@native-html/render';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useCampusNewsById } from '@/hooks/useCampusNews';
import { useToastStore } from '@/store/toastStore';
import { formatTime } from '@/utils/date';

const { width } = Dimensions.get('window');

export default function Index() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const { data: article, isLoading, error } = useCampusNewsById(id as string);

  useEffect(() => {
    if (error) {
      useToastStore.getState().showToast({
        title: 'Error',
        message: 'Failed to load article details.',
        preset: 'error',
      });
      router.back();
    }
  }, [error]);

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <Spinner visible={isLoading} color={COLORS.primary} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerIcon}>
          <Ionicons name="arrow-back" size={26} color={COLORS.white} />
        </TouchableOpacity>
        <AppText style={styles.headerTitle} numberOfLines={1}>
          {article?.category?.toUpperCase() || 'NEWS GIST'}
        </AppText>
        <TouchableOpacity style={styles.headerIcon}>
          <Ionicons name="share-social-outline" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {article && (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Cover Image */}
          {article.coverImageUrl ? (
            <Image source={{ uri: article.coverImageUrl }} style={styles.coverImage} />
          ) : null}

          <View style={styles.contentContainer}>
            <AppText style={styles.title}>{article.title}</AppText>
            <View style={styles.metaContainer}>
              <AppText style={styles.metaText}>By Campus Info</AppText>
              <AppText style={styles.metaText}>{formatTime(article.createdAt)}</AppText>
            </View>

            {/* HTML Content */}
            <RenderHtml
              contentWidth={width - 32} // 16px padding on each side
              source={{ html: article.content || '<p>No content available.</p>' }}
              tagsStyles={tagsStyles}
            />
          </View>
        </ScrollView>
      )}
    </ScreenWrapper>
  );
}

const tagsStyles = {
  p: {
    fontFamily: FONTS.opensan,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textDark,
    marginBottom: 16,
  },
  h1: { fontFamily: FONTS.opensan, fontSize: 24, fontWeight: 'bold' as any, color: COLORS.textDarkAlt },
  h2: { fontFamily: FONTS.opensan, fontSize: 20, fontWeight: 'bold' as any, color: COLORS.textDarkAlt },
  h3: { fontFamily: FONTS.opensan, fontSize: 18, fontWeight: 'bold' as any, color: COLORS.textDarkAlt },
  a: { color: COLORS.blueSolid, textDecorationLine: 'underline' as any },
  img: { marginVertical: 10, borderRadius: 8 },
  li: { fontFamily: FONTS.opensan, fontSize: 14, lineHeight: 22, color: COLORS.textDark },
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  headerIcon: {
    padding: 4,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: FONTS.opensan,
    letterSpacing: 1,
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 10,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  coverImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textDarkAlt,
    fontFamily: FONTS.opensan,
    marginBottom: 12,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.greyBorder,
    paddingBottom: 10,
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textMediumDark,
    fontFamily: FONTS.opensan,
  },
});
