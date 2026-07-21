// app/space/notes/detail/[id].tsx (example route)
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import AppText from '@/components/ui/AppText';

const Index = () => {
  return (
    <ScreenWrapper bg={COLORS.milky}>
      {/* 1) Top purple app header: ONLY back */}
      <AppHeader
        backgroundColor={COLORS.milky}
        left={
          <TouchableOpacity
            style={styles.backRow}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={20} color={COLORS.primary} />
            <AppText style={styles.backText}>Back</AppText>
          </TouchableOpacity>
        }
      />

      {/* 2) Fixed meta + title + icons row (under header) */}
      <View style={styles.metaBar}>
        <View style={{ flex: 1 }}>
          <AppText style={styles.lastEditedText}>Last edited on 19.30</AppText>
        </View>

        <View style={styles.metaIconsRow}>
          <Ionicons
            name="search-outline"
            size={20}
            color="#111827"
            style={styles.metaIcon}
          />
          <Ionicons
            name="bookmark-outline"
            size={20}
            color="#111827"
            style={styles.metaIcon}
          />

          {/* Blue block taking full height on the right */}
          <TouchableOpacity style={styles.moreButton}>
            <Ionicons
              name="ellipsis-horizontal"
              size={18}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* 3) Scrollable content only */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleRow}>
          <Ionicons
            name="bulb-outline"
            size={22}
            color="#FACC15"
            style={styles.titleIcon}
          />
          <AppText style={styles.title}>New Product{'\n'}Ideas</AppText>
        </View>

        {/* Image card with floating pencil */}
        <View style={styles.imageCard}>
          <Image
            source={require('@/assets/images/courseone.jpg')}
            style={styles.image}
            resizeMode="cover"
          />

          <View style={styles.fabWrapper}>
            <View style={styles.fabCircle}>
              <Ionicons name="pencil" size={28} color="#6A3EA1" />
            </View>
          </View>
        </View>

        {/* Body text */}
        <AppText style={styles.bodyText}>
          Create a mobile app UI Kit that provide a basic notes functionality
          but with some improvement.
        </AppText>
        <AppText style={styles.bodyText}>
          There will be a choice to select what kind of notes that user needed,
          so the experience while taking notes can be unique based on the needs.
        </AppText>

        {/* Reminder line */}
        <AppText style={styles.reminderText}>
          Reminder set on 15/07/2021, 18:30
        </AppText>

        {/* Tags row */}
        <View style={styles.tagsRow}>
          <View style={[styles.tag, styles.tagSecondary]}>
            <AppText style={[styles.tagText, styles.tagSecondaryText]}>
              Important
            </AppText>
          </View>
          <View style={[styles.tag, styles.tagPrimary]}>
            <AppText style={[styles.tagText, styles.tagPrimaryText]}>
              Top Priority
            </AppText>
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },

  // Fixed bar under AppHeader
  metaBar: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    marginTop: 50,
    paddingTop: 14,
    paddingBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastEditedText: {
    fontSize: 11,
    color: '#6B7280',
    fontFamily: FONTS.opensan,
    marginBottom: 6,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom:20
  },
  titleIcon: {
    marginRight: 8,
    marginTop: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    fontFamily: FONTS.opensan,
    lineHeight: 28,
  },

  metaIconsRow: {
    flexDirection: 'row',
    alignItems: 'stretch', 
    marginLeft: 12,
  },
  metaIcon: {
    marginLeft: 12,
    alignSelf: 'center',
  },
  moreButton: {
    marginLeft: 12,

    // alignSelf: 'stretch',     
    paddingHorizontal: 14,    
    backgroundColor: '#2563EB', 
    justifyContent: 'center',  
    alignItems: 'center',     
  },

  // Scroll area
  scroll: {
    backgroundColor: COLORS.milky,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
  },

  imageCard: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: 180,
  },
  fabWrapper: {
    position: 'absolute',
    bottom: 12,
    right: 12,
  },
  fabCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },

  bodyText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#4B5563',
    fontFamily: FONTS.opensan,
    marginBottom: 12,
  },

  reminderText: {
    fontSize: 11,
    color: '#9CA3AF',
    fontFamily: FONTS.opensan,
    marginTop: 8,
    marginBottom: 12,
  },

  tagsRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  tag: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginRight: 10,
  },
  tagText: {
    fontSize: 11,
    fontFamily: FONTS.opensan,
  },
  tagSecondary: {
    backgroundColor: '#EFEEF0',
  },
  tagSecondaryText: {
    color: '#827D89',
    fontWeight: '500',
  },
  tagPrimary: {
    backgroundColor: '#EFEEF0',
  },
  tagPrimaryText: {
    color: '#827D89',
    fontWeight: '600',
  },
});

export default Index;
