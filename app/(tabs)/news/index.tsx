import { getCampusNewsRequest } from '@/api/routes/news';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { NewsArticle } from '@/types/advert';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import React from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function NewsGistScreen() {
  const router = useRouter();

  const { data: news = [], isLoading } = useQuery({
    queryKey: ['campusNews'],
    queryFn: () => getCampusNewsRequest(),
  });

  const topArticle = news[0];
  const sideArticles = news.slice(1, 3);
  const listArticles = news.slice(3);

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg="#111321">
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerIcon}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
        <AppText style={styles.headerTitle}>NEWS GIST</AppText>
        <TouchableOpacity style={styles.headerIcon}>
          <Ionicons name="menu" size={30} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {isLoading ? (
          <View style={{ marginTop: 40 }}>
            <ActivityIndicator size="large" color={COLORS.primary} />
          </View>
        ) : (
          <>
            {/* Top Featured Article */}
            {topArticle && (
              <TouchableOpacity activeOpacity={0.9} style={styles.heroCard}>
                <Image source={{ uri: topArticle.coverImageUrl }} style={styles.heroImage} />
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
                  <TouchableOpacity activeOpacity={0.9} key={article.id} style={styles.squareCard}>
                    <Image source={{ uri: article.coverImageUrl }} style={styles.squareImage} />
                    <View style={styles.squareOverlay}>
                      <AppText style={styles.squareTitle} numberOfLines={2}>
                        {article.title.toUpperCase()}
                      </AppText>
                      <View style={styles.readMoreBtn}>
                        <AppText style={styles.readMoreText}>READ MORE.</AppText>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* List Articles */}
            <View style={styles.listContainer}>
              {listArticles.map((article: NewsArticle) => (
                <TouchableOpacity activeOpacity={0.9} key={article.id} style={styles.listCard}>
                  <Image source={{ uri: article.coverImageUrl }} style={styles.listImage} />
                  <View style={styles.listContent}>
                    <AppText style={styles.listTitle} numberOfLines={1}>
                      {article.title.toUpperCase()}
                    </AppText>
                    <AppText style={styles.listSummary} numberOfLines={2}>
                      {article.summary || 'Click to read more about this update on campus.'}
                    </AppText>
                    <View style={[styles.readMoreBtn, { alignSelf: 'flex-start', marginTop: 6 }]}>
                      <AppText style={styles.readMoreText}>READ MORE.</AppText>
                    </View>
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
    backgroundColor: '#111321', // Dark blue/black background for header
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
    color: '#fff',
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
    backgroundColor: '#ddd',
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
    backgroundColor: 'rgba(0,0,0,0.5)', // Dark transparent overlay
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  heroTitle: {
    color: '#fff',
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
    backgroundColor: '#ddd',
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
    backgroundColor: 'rgba(128, 140, 200, 0.7)', // Purple-ish tint from screenshot
    paddingVertical: 8,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  squareTitle: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
    fontFamily: FONTS.opensan,
  },

  // Common Read More button
  readMoreBtn: {
    backgroundColor: '#E60023', // Red color from mockup
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 2,
  },
  readMoreText: {
    color: '#fff',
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
    backgroundColor: '#fff',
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
    color: '#111321',
    fontFamily: FONTS.opensan,
    marginBottom: 4,
  },
  listSummary: {
    fontSize: 10,
    color: '#666',
    fontFamily: FONTS.opensan,
    lineHeight: 14,
  },
});
