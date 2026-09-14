import { Ionicons } from '@expo/vector-icons';
import RenderHtml from '@native-html/render';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Dimensions, Image, ScrollView, Share, StyleSheet, TouchableOpacity, View } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useCampusNewsById } from '@/hooks/useCampusNews';
import { useToastStore } from '@/store/toastStore';
import { formatTime } from '@/utils/date';

const { width } = Dimensions.get('window');

const DEFAULT_NEWS_IMAGE = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop';

const SafeNewsImage: React.FC<{ uri?: string | null; style: any; resizeMode?: 'cover' | 'contain' }> = ({
  uri,
  style,
  resizeMode = 'cover',
}) => {
  const secureUrl = uri ? uri.replace(/^http:\/\//i, 'https://') : DEFAULT_NEWS_IMAGE;
  const [source, setSource] = React.useState({ uri: secureUrl });

  React.useEffect(() => {
    setSource({ uri: uri ? uri.replace(/^http:\/\//i, 'https://') : DEFAULT_NEWS_IMAGE });
  }, [uri]);

  return (
    <Image
      source={source}
      style={style}
      resizeMode={resizeMode}
      onError={() => setSource({ uri: DEFAULT_NEWS_IMAGE })}
    />
  );
};

export default function Index() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const { data: article, isLoading, error } = useCampusNewsById(id as string);

  const handleBack = () => {
    router.replace('/(tabs)/news' as any);
  };

  const handleShare = async () => {
    if (!article) return;
    try {
      await Share.share({
        title: article.title,
        message: `${article.title}\n\nRead more on Gressio Campus News!`,
      });
    } catch {
      // Ignored
    }
  };

  useEffect(() => {
    if (error) {
      useToastStore.getState().showToast({
        title: 'Error',
        message: 'Failed to load article details.',
        preset: 'error',
      });
      handleBack();
    }
  }, [error]);

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <Spinner visible={isLoading} color={COLORS.primary} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.headerIcon}>
          <Ionicons name="arrow-back" size={26} color={COLORS.white} />
        </TouchableOpacity>
        <AppText style={styles.headerTitle} numberOfLines={1}>
          {article?.category?.toUpperCase() || 'CAMPUS GIST'}
        </AppText>
        <TouchableOpacity style={styles.headerIcon} onPress={handleShare}>
          <Ionicons name="share-social-outline" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {article && (
        <ScrollView
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Article Title & Meta */}
          <View style={styles.contentHeader}>
            <AppText style={styles.title}>{article.title}</AppText>
            <View style={styles.metaContainer}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="newspaper-outline" size={14} color={COLORS.primary} style={{ marginRight: 4 }} />
                <AppText style={styles.metaText}>By Campus Info</AppText>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="time-outline" size={14} color={COLORS.textMediumDark} style={{ marginRight: 4 }} />
                <AppText style={styles.metaText}>{formatTime(article.createdAt)}</AppText>
              </View>
            </View>
          </View>

          {/* Featured Cover Image Card */}
          <View style={styles.coverImageContainer}>
            <SafeNewsImage
              uri={article.coverImageUrl}
              style={styles.coverImage}
              resizeMode="contain"
            />
          </View>

          {/* HTML Content Body */}
          <View style={styles.bodyContainer}>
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
  h1: { fontFamily: FONTS.opensan, fontSize: 22, fontWeight: 'bold' as any, color: COLORS.textDarkAlt, marginVertical: 10 },
  h2: { fontFamily: FONTS.opensan, fontSize: 18, fontWeight: 'bold' as any, color: COLORS.textDarkAlt, marginVertical: 8 },
  h3: { fontFamily: FONTS.opensan, fontSize: 16, fontWeight: 'bold' as any, color: COLORS.textDarkAlt, marginVertical: 6 },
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
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
    zIndex: 10,
  },
  headerIcon: {
    padding: 6,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
    fontFamily: FONTS.opensan,
    letterSpacing: 1,
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 10,
  },
  scrollContent: {
    paddingBottom: 60,
  },
  contentHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textDarkAlt,
    fontFamily: FONTS.opensan,
    marginBottom: 10,
    lineHeight: 28,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.greyBorder,
    paddingBottom: 10,
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textMediumDark,
    fontFamily: FONTS.opensan,
  },
  coverImageContainer: {
    marginHorizontal: 16,
    height: 240,
    backgroundColor: '#0F172A',
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  bodyContainer: {
    paddingHorizontal: 16,
  },
});
