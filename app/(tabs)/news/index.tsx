import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { NewsArticle } from '@/types/advert';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

import { useCampusNews } from '@/hooks/useCampusNews';
import { useToastStore } from '@/store/toastStore';

const DEFAULT_NEWS_IMAGE = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop';

const SafeNewsImage: React.FC<{ uri?: string | null; style: any }> = ({ uri, style }) => {
  const secureUrl = uri ? uri.replace(/^http:\/\//i, 'https://') : DEFAULT_NEWS_IMAGE;
  const [source, setSource] = React.useState({ uri: secureUrl });

  React.useEffect(() => {
    setSource({ uri: uri ? uri.replace(/^http:\/\//i, 'https://') : DEFAULT_NEWS_IMAGE });
  }, [uri]);

  return (
    <Image
      source={source}
      style={style}
      onError={() => setSource({ uri: DEFAULT_NEWS_IMAGE })}
    />
  );
};

export default function Index() {
  const router = useRouter();

  const { data: news = [], isLoading, error } = useCampusNews();

  useEffect(() => {
    if (error) {
      useToastStore.getState().showToast({
        title: 'Error',
        message: 'Failed to load news feed.',
        preset: 'error',
      });
    }
  }, [error]);

  const topArticle = news[0];
  const sideArticles = news.slice(1, 3);
  const listArticles = news.slice(3);

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <Spinner visible={isLoading} color={COLORS.primary} />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerIcon}>
          <Ionicons name="arrow-back" size={26} color={COLORS.white} />
        </TouchableOpacity>
        <AppText style={styles.headerTitle}>NEWS GIST</AppText>
        {/* <TouchableOpacity style={styles.headerIcon}>
          <Ionicons name="menu" size={30} color={COLORS.white} />
        </TouchableOpacity> */}
        <View style={{ width: 26 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {!isLoading && (
          <>
            {/* Top Featured Article */}
            {topArticle && (
              <TouchableOpacity onPress={() => router.navigate(`/news/${topArticle.id}` as any)} activeOpacity={0.9} style={styles.heroCard}>
                <SafeNewsImage uri={topArticle.coverImageUrl} style={styles.heroImage} />
                <View style={styles.heroOverlay}>
                  <AppText style={styles.heroTitle} numberOfLines={2}>
                    {topArticle.title.toUpperCase()}
                  </AppText>
                </View>
              </TouchableOpacity>
            )}

            {/* Side-by-side Featured */}
            {sideArticles.length > 0 && (
              <View style={styles.rowFeatured}>
                {sideArticles.map((article: NewsArticle) => (
                  <TouchableOpacity onPress={() => router.navigate(`/news/${article.id}` as any)} activeOpacity={0.9} key={article.id} style={styles.squareCard}>
                    <SafeNewsImage uri={article.coverImageUrl} style={styles.squareImage} />
                    <View style={styles.squareOverlay}>
                      <AppText style={styles.squareTitle} numberOfLines={2}>
                        {article.title.toUpperCase()}
                      </AppText>
                      <TouchableOpacity onPress={() => router.navigate(`/news/${article.id}` as any)} style={styles.readMoreBtn}>
                        <AppText style={styles.readMoreText}>READ MORE.</AppText>
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* List Articles */}
            <View style={styles.listContainer}>
              {listArticles.map((article: NewsArticle) => (
                <TouchableOpacity onPress={() => router.navigate(`/news/${article.id}` as any)} activeOpacity={0.9} key={article.id} style={styles.listCard}>
                  <SafeNewsImage uri={article.coverImageUrl} style={styles.listImage} />
                  <View style={styles.listContent}>
                    <AppText style={styles.listTitle} numberOfLines={1}>
                      {article.title.toUpperCase()}
                    </AppText>
                    <AppText style={styles.listSummary} numberOfLines={2}>
                      {article.summary || 'Click to read more about this update on campus.'}
                    </AppText>
                    <TouchableOpacity onPress={() => router.navigate(`/news/${article.id}` as any)} style={[styles.readMoreBtn, { alignSelf: 'flex-start', marginTop: 6 }]}>
                      <AppText style={styles.readMoreText}>READ MORE.</AppText>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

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
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: FONTS.opensan,
    letterSpacing: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 40,
  },

  // Hero Card
  heroCard: {
    width: '100%',
    height: 220,
    marginBottom: 20,
    backgroundColor: COLORS.greyBg,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.modalOverlay,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  heroTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: FONTS.opensan,
    textAlign: 'center',
    letterSpacing: 0.5,
  },

  // Row Featured
  rowFeatured: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  squareCard: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: COLORS.greyBg,
  },
  squareImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  squareOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.overlayMedium, // Tint from screenshot
    paddingVertical: 8,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  squareTitle: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
    fontFamily: FONTS.opensan,
  },

  // Common Read More button
  readMoreBtn: {
    backgroundColor: COLORS.red, // Red color from mockup
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 2,
  },
  readMoreText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: 'bold',
    fontFamily: FONTS.opensan,
  },

  // List Container
  listContainer: {
    marginTop: 10,
  },
  listCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    marginBottom: 12,
    padding: 0,
  },
  listImage: {
    width: 100,
    height: 100,
    resizeMode: 'cover',
  },
  listContent: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
  },
  listTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.textDarkAlt,
    fontFamily: FONTS.opensan,
    marginBottom: 4,
  },
  listSummary: {
    fontSize: 10,
    color: COLORS.textMediumDark,
    fontFamily: FONTS.opensan,
    lineHeight: 14,
  },
});
