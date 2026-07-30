// app/(main)/advert-detail.tsx
import { deleteAdRequest, getAdByIdRequest, recordAdInteractionRequest, updateAdRequest } from '@/api/routes/ads';
import { sendMessageRequest } from '@/api/routes/messages';
import CaretUp from '@/assets/images/icons/caretup.svg';
import PostAdModal from '@/components/advert/PostAdModal';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useAuthStore } from '@/store/auth';
import { AdCampaign, CreateAdPayload } from '@/types/advert';
import * as Burnt from '@/utils/toast';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Linking,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

const PAGE_PADDING = 16;

export default function Index() {
  const router = useRouter();
  const { id, advertiser } = useLocalSearchParams<{ id?: string; advertiser?: string }>();
  const [ad, setAd] = useState<AdCampaign | null>(null);
  const { user } = useAuthStore();
  const [isMessageModalVisible, setMessageModalVisible] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const bounceY = useSharedValue(0);
  const dragY = useSharedValue(0);

  useEffect(() => {
    bounceY.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 500, easing: Easing.out(Easing.quad) }),
        withTiming(0, { duration: 500, easing: Easing.in(Easing.quad) })
      ),
      -1,
      true
    );
  }, [bounceY]);

  useEffect(() => {
    const loadAd = async () => {
      if (id && !id.startsWith('dummy')) {
        try {
          const data = await getAdByIdRequest(id);
          setAd(data);
          await recordAdInteractionRequest(id, 'IMPRESSION');
        } catch (err) {
        }
      }
    };
    loadAd();
  }, [id]);

  const handleAction = async (type: 'CLICK' | 'SWIPE_UP') => {
    if (id && !id.startsWith('dummy')) {
      try {
        await recordAdInteractionRequest(id, type);
      } catch (err) {
        console.error('Failed recording interaction:', err);
      }
    }

    if (user?.id === ad?.userId) {
      Burnt.toast({
        title: 'This is your Ad',
        preset: 'error',
        message: 'You cannot message yourself.',
        duration: 3,
      });
      return;
    }

    if (ad?.userId) {
      setMessageText(`Hi, I am interested in your advert on Gressio: ${ad.title || ''}`);
      setMessageModalVisible(true);
    } else if (ad?.ctaActionUrl) {
      Linking.openURL(ad.ctaActionUrl).catch(() => { });
    }
  };

  const handleSendMessage = async () => {
    if (!messageText.trim() || !ad?.userId) return;
    setIsSending(true);
    try {
      await sendMessageRequest({
        receiverId: ad.userId,
        content: messageText,
        mediaUrl: ad.mediaUrl,
        attachmentType: 'ADVERT_INQUIRY',
        metadata: {
          adId: ad.id,
          adTitle: ad.title,
        },
      });
      setMessageModalVisible(false);
      setTimeout(() => {
        Burnt.toast({
          title: 'Message Sent!',
          preset: 'done',
          message: 'The advertiser has been notified.',
          haptic: 'success',
          duration: 3,
        });
      }, 400);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to send message.');
    } finally {
      setIsSending(false);
    }
  };

  const handleDelete = () => {
    Alert.alert('Delete Advertisement', 'Are you sure you want to permanently delete this advert?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          if (!id) return;
          setIsDeleting(true);
          try {
            await deleteAdRequest(id);
            Burnt.toast({ title: 'Ad Deleted', preset: 'done' });
            router.back();
          } catch (err) {
            console.error(err);
            Burnt.toast({ title: 'Error', preset: 'error', message: 'Could not delete ad' });
          } finally {
            setIsDeleting(false);
          }
        },
      },
    ]);
  };

  const handleUpdate = async (payload: Partial<CreateAdPayload>) => {
    if (!id) return;
    try {
      const updatedAd = await updateAdRequest(id, payload);
      setAd(updatedAd);
      setIsEditModalVisible(false);
      setTimeout(() => {
        Burnt.toast({ title: 'Ad Updated', preset: 'done' });
      }, 400);
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const swipeGesture = Gesture.Pan()
    .onChange((event) => {
      if (event.changeY < 0) {
        dragY.value += event.changeY;
        if (dragY.value < -40) dragY.value = -40;
      }
    })
    .onEnd(() => {
      if (dragY.value <= -30) {
        runOnJS(handleAction)('SWIPE_UP');
      }
      dragY.value = withTiming(0, { duration: 250, easing: Easing.out(Easing.quad) });
    });

  const swipeAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: bounceY.value + dragY.value }],
  }));

  const advertiserName = ad?.advertiserName || advertiser || 'JOHNSON SARAH';
  const ctaText = ad?.ctaText || 'LEARN MORE';
  const imageSource = ad?.mediaUrl && ad.mediaUrl.startsWith('http')
    ? { uri: ad.mediaUrl }
    : require('@/assets/images/sponsoradvert1.png');

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <AppHeader
        title="ADVERT PAGE"
        titleColor={COLORS.white}
        right={
          user?.profileImage ? (
            <Image source={{ uri: user.profileImage }} style={styles.headerCircle} />
          ) : (
            <View style={styles.headerCircle} />
          )
        }
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Sponsor top strip */}
        <View style={styles.innerPadding}>
          <View style={styles.sponsorStrip}>
            <View style={styles.sponsorLeft}>
              <Image
                source={ad?.user?.profileImage ? { uri: ad.user.profileImage } : require('@/assets/images/profile.png')}
                style={styles.sponsorAvatar}
              />
              <View style={styles.sponsorTextCol}>
                <AppText style={styles.sponsorName}>{advertiserName}</AppText>
                <AppText style={styles.sponsorSub}>
                  Sponsored {ad ? `(${ad.durationHours}h Campaign)` : ''}
                </AppText>
              </View>
            </View>

            <TouchableOpacity
              style={styles.viewAdsPill}
              activeOpacity={0.9}
              onPress={() => router.back()}
            >
              <AppText style={styles.viewAdsText}>All Ads</AppText>
            </TouchableOpacity>
          </View>
        </View>

        {/* Main advert image/card centered */}
        <View style={styles.mainAdCard}>
          <Image source={imageSource} style={styles.mainAdImage} resizeMode="cover" />
        </View>

        {/* Ad Controls for Owner */}
        {user?.id === ad?.userId && (
          <View style={styles.ownerControls}>
            <TouchableOpacity
              style={[styles.ownerBtn, { backgroundColor: COLORS.primary }]}
              onPress={() => setIsEditModalVisible(true)}
            >
              <AppText style={styles.ownerBtnText}>Edit Ad</AppText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.ownerBtn, { backgroundColor: '#E8083E' }]}
              onPress={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <ActivityIndicator color={COLORS.white} size="small" />
              ) : (
                <AppText style={styles.ownerBtnText}>Delete Ad</AppText>
              )}
            </TouchableOpacity>
          </View>
        )}

        {/* Learn more + subtitle under it */}
        {user?.id !== ad?.userId && (
          <View style={[styles.innerPadding, styles.learnMoreBlock]}>
            <TouchableOpacity
              style={styles.learnMoreBtn}
              activeOpacity={0.9}
              onPress={() => handleAction('CLICK')}
            >
              <AppText style={styles.learnMoreText}>{ctaText}</AppText>
            </TouchableOpacity>

            <AppText style={styles.learnMoreSub}>MESSAGE ADVERTISER TO LEARN MORE</AppText>
          </View>
        )}

        {/* Swipe up hint with gesture & animation */}
        {user?.id !== ad?.userId && (
          <GestureDetector gesture={swipeGesture}>
            <Animated.View style={[styles.swipeUpBlock, swipeAnimatedStyle]}>
              <CaretUp />
              <AppText style={styles.swipeUpHint}>SWIPE UP</AppText>
              <AppText style={styles.swipeUpSub}>TO MESSAGE ADVERTISER</AppText>
            </Animated.View>
          </GestureDetector>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>

      <Modal visible={isMessageModalVisible} transparent animationType="slide">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <AppText style={styles.modalTitle}>Message Advertiser</AppText>
              <TouchableOpacity onPress={() => setMessageModalVisible(false)}>
                <AppText style={styles.modalClose}>✕</AppText>
              </TouchableOpacity>
            </View>
            <CustomInput
              style={{ minHeight: 80, textAlignVertical: 'top' }}
              value={messageText}
              onChangeText={setMessageText}
              multiline
              placeholder="Type your message..."
            />
            <TouchableOpacity
              style={styles.sendBtn}
              onPress={handleSendMessage}
              disabled={isSending}
            >
              {isSending ? (
                <ActivityIndicator color={COLORS.white} size="small" />
              ) : (
                <AppText style={styles.sendBtnText}>Send Message</AppText>
              )}
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      <PostAdModal
        visible={isEditModalVisible}
        onClose={() => setIsEditModalVisible(false)}
        onSubmit={handleUpdate}
        initialData={ad || undefined}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 52,
    paddingBottom: 16,
  },
  innerPadding: {
    paddingHorizontal: PAGE_PADDING,
  },
  headerCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.white,
  },
  sponsorStrip: {
    marginTop: 12,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sponsorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sponsorAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  sponsorTextCol: {
    justifyContent: 'center',
  },
  sponsorName: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
  sponsorSub: {
    fontSize: 9,
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
  viewAdsPill: {
    paddingHorizontal: 6,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#E8083E',
  },
  viewAdsText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.white,
    fontFamily: FONTS.opensan,
  },
  mainAdCard: {
    marginTop: 16,
    alignSelf: 'center',
    width: 330,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
  },
  mainAdImage: {
    width: '100%',
    height: 360,
  },
  learnMoreBlock: {
    marginTop: 18,
  },
  learnMoreBtn: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 4,
    backgroundColor: '#E8083E',
    alignSelf: 'flex-start',
  },
  learnMoreText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.white,
    fontFamily: FONTS.opensan,
  },
  learnMoreSub: {
    marginTop: 6,
    fontSize: 10,
    color: COLORS.white,
    fontFamily: FONTS.opensan,
  },
  swipeUpBlock: {
    marginTop: 32,
    alignItems: 'center',
  },
  swipeUpHint: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.white,
    marginTop: 6,
    fontFamily: FONTS.opensan,
  },
  swipeUpSub: {
    fontSize: 11,
    color: COLORS.white,
    marginTop: 4,
    fontFamily: FONTS.opensan,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },
  modalClose: {
    fontSize: 20,
    color: COLORS.grey,
    paddingHorizontal: 8,
  },
  messageInput: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    minHeight: 100,
    textAlignVertical: 'top',
    fontSize: 14,
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
    marginBottom: 16,
    backgroundColor: '#F9FAFB',
  },
  sendBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  sendBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
  ownerControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 24,
    paddingHorizontal: PAGE_PADDING,
  },
  ownerBtn: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 120,
  },
  ownerBtnText: {
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
    fontSize: 13,
  },
});
