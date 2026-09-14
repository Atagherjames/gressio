import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import { addMarketplaceReview, getMarketplaceProduct } from '@/api/routes/marketplace';
import MarketplaceReviewCard from '@/components/marketplace/MarketplaceReviewCard';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { useFileUpload } from '@/hooks/useFileUpload';
import { useAuthStore } from '@/store/auth';
import { useMarketplaceStore } from '@/store/marketplaceStore';
import * as Burnt from '@/utils/toast';
import { Image } from 'expo-image';
import Spinner from 'react-native-loading-spinner-overlay';
import Svg, { Defs, Path, Rect } from 'react-native-svg';

const { width } = Dimensions.get('window');

export default function ProductDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [reviewImage, setReviewImage] = useState<any>(null);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const { pickImage, uploadFile, isUploading } = useFileUpload({ folderPath: 'MARKETPLACE', showSuccessToast: false });

  const handlePickReviewImage = async () => {
    const asset = await pickImage([1, 1], false);
    if (asset) {
      setReviewImage(asset);
    }
  };

  const handleSubmitReview = async () => {
    if (rating === 0) {
      Burnt.toast({ title: 'Select Rating', message: 'Please select a star rating first', preset: 'error' });
      return;
    }
    if (!product || !product.id) return;

    try {
      setSubmittingReview(true);

      let imageUrl = undefined;
      if (reviewImage && reviewImage.fileUri) {
        const uploadedUrl = await uploadFile(reviewImage.fileUri, reviewImage.fileName, reviewImage.fileExt, reviewImage.mimeType);
        if (uploadedUrl) {
          imageUrl = uploadedUrl;
        } else {
          throw new Error('Failed to upload image. Please try again.');
        }
      }

      await addMarketplaceReview(product.id, {
        rating,
        comment: reviewText,
        image: imageUrl,
      });
      Burnt.toast({ title: 'Review Added', message: 'Your review has been successfully submitted.', preset: 'done' });
      setReviewText('');
      setRating(0);
      setReviewImage(null);
      fetchProductDetails();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to add review';
      Burnt.toast({ title: 'Error', message: errorMessage, preset: 'error' });
    } finally {
      setSubmittingReview(false);
    }
  };

  const user = useAuthStore((state: any) => state.user);
  const addToCart = useMarketplaceStore((state: any) => state.addToCart);
  const cart = useMarketplaceStore((state: any) => state.cart);
  const cartCount = cart.reduce((total: number, item: any) => total + item.qty, 0);
  const isInCart = product ? cart.some((c: any) => c.id === product.id) : false;
  const hasReviewed = product?.reviews?.some((review: any) => review.userId === user?.id) || false;
  const [reviewText, setReviewText] = useState('');

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  const fetchProductDetails = async () => {
    try {
      const data = await getMarketplaceProduct(id as string);
      setProduct(data?.data || data);
    } catch (error) {

      Burnt.toast({ title: 'Error', message: 'Failed to load product details', preset: 'error' });
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product?.qty !== undefined && product.qty <= 0) return;
    if (product && !isInCart) {
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        qty: 1,
        image: product.images?.[0] || '',
      });
      Burnt.toast({ title: 'Added!', message: 'Item added to cart', preset: 'done' });
    } else if (isInCart) {
      router.navigate('/(tabs)/(marketplace)/cart');
    }
  };

  const handleSendMessage = () => {
    Burnt.toast({ title: 'Message Sent', message: 'Notification sent to seller', preset: 'done' });
  };

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <View style={styles.header}>
        <View style={StyleSheet.absoluteFill}>
          <Svg width="100%" height="100%">
            <Defs>
              <SharedGradient id="headerGrad" />
            </Defs>
            <Rect width="100%" height="100%" fill="url(#headerGrad)" />
          </Svg>
        </View>
        <TouchableOpacity style={styles.headerLeft} onPress={() => router.back()}>
          <Ionicons name="storefront-outline" size={24} color={COLORS.white} />
          <AppText style={styles.headerTitle}>Buy</AppText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cartBtn} onPress={() => router.navigate('/(tabs)/(marketplace)/cart')}>
          <View>
            <Svg width="17" height="17" viewBox="0 0 17 17" fill="none">
              <Path fillRule="evenodd" clipRule="evenodd" d="M0.59635 0.0220851L0.833778 0.0662595C1.3611 0.162889 1.6151 0.209823 1.84425 0.461059C2.04303 0.676405 2.0955 0.927641 2.19765 1.39974L2.53723 2.88508L16.1261 2.92649C16.369 2.92649 16.5705 3.11146 16.5954 3.3489L16.5927 3.46485C16.5264 4.11917 15.7064 6.33336 15.0355 8.15275C14.6518 9.19359 14.3122 10.1047 14.2101 10.4553C14.1548 10.6403 13.9975 10.7673 13.8152 10.7894C12.4928 10.9522 9.26538 11.0682 6.73369 11.1593L4.50847 11.2449L3.89554 11.2532C3.19429 11.2532 2.52343 11.2559 2.36882 11.6618L2.355 11.6921C2.30807 11.8247 2.28598 11.9406 2.28598 12.04C2.28598 12.1615 2.32187 12.2609 2.3826 12.3382C2.45439 12.4293 2.57036 12.5011 2.7084 12.5563C2.89613 12.6281 3.12805 12.664 3.37101 12.664L5.07442 12.6474C7.94017 12.6115 12.849 12.5535 13.3073 12.8848C13.4425 12.9842 13.5115 13.1416 13.5005 13.2962C13.4453 14.1465 13.0008 14.1493 12.0897 14.1106C12.1781 14.2929 12.225 14.4944 12.2305 14.6959C12.236 14.892 12.2002 15.0935 12.1284 15.2785C12.0566 15.4662 11.9434 15.6401 11.7943 15.7837L11.7777 15.7975C11.4244 16.1288 10.897 16.2834 10.251 16.0432C9.66569 15.8279 9.40343 15.3144 9.40343 14.7898C9.40343 14.591 9.43932 14.3895 9.51111 14.2073L9.56078 14.0913H5.73703L5.78398 14.2376C5.91373 14.6628 5.87507 15.0383 5.7315 15.3447C5.64316 15.5325 5.51617 15.6898 5.36709 15.8141C5.22076 15.9356 5.04957 16.0267 4.86459 16.0819C4.52777 16.1868 4.14956 16.1702 3.81826 16.0129C3.26609 15.7533 3.02588 15.2426 3.03692 14.7373C3.03968 14.5441 3.08388 14.3481 3.16118 14.1686L3.19154 14.0996C2.29979 14.0582 1.57093 13.8318 1.08779 12.9069C0.908333 12.5646 0.825488 12.225 0.825488 11.9102C0.825488 11.521 0.944216 11.1648 1.14852 10.8639C1.3473 10.574 1.62892 10.3338 1.96022 10.1599C2.18661 10.0412 2.4406 9.95282 2.7084 9.90036C2.53999 9.05002 2.12863 7.25548 1.71727 5.51615C1.2921 3.72989 0.872421 2.02369 0.720575 1.51294L0.364449 1.42183C0.146343 1.37213 0 1.17612 0 0.96077V0.472103C0 0.209823 0.212607 0 0.472126 0C0.513539 0 0.554935 0.005521 0.593587 0.0165644L0.59635 0.0220851ZM3.8707 8.68835L4.08329 8.68283L4.075 8.2411L3.7796 8.24662L3.8707 8.68835ZM13.0919 8.67731L13.3183 8.68559C13.3431 8.64694 13.3707 8.58897 13.3984 8.52271L13.4812 8.2549L13.0947 8.26319L13.0919 8.68007V8.67731ZM13.0919 7.09535L13.5502 7.10087V6.6757L13.0919 6.70331V7.09535ZM11.5072 7.10915L11.9544 7.10364L11.9434 6.6619L11.5072 6.65914L11.4989 6.88277L11.5072 7.10915ZM7.05119 8.7132L7.24171 8.70492L7.23618 8.2549L6.79442 8.26319L6.79169 8.70216L7.04843 8.7132H7.05119ZM11.5237 8.68007L11.9655 8.66351L11.96 8.2411L11.5265 8.23834L11.5237 8.68283V8.68007ZM11.5403 5.53272L11.9655 5.52444L11.9683 5.08822L11.5265 5.0827L11.5403 5.52995V5.53272ZM5.19868 7.10915L5.65146 7.10087L5.64317 6.6619L5.19868 6.65638L5.18762 6.90209L5.19592 7.10915H5.19868ZM5.46371 5.541L5.66248 5.52995L5.66524 5.08822L5.22352 5.0827L5.23733 5.53824L5.46371 5.54376V5.541ZM6.79994 5.53548L7.24171 5.54376L7.24444 5.09098L6.89107 5.07166L6.79442 5.08546L6.79994 5.53824V5.53548ZM5.21799 8.68007L5.66524 8.66351L5.65972 8.2411L5.22352 8.23558L5.22075 8.68283L5.21799 8.68007ZM10.3697 5.53548H10.389L10.3918 5.0827L9.9556 5.07994L9.96665 5.53548L10.3697 5.53824V5.53548ZM8.77671 5.53548H8.81261L8.81813 5.08822L8.37641 5.09927L8.38466 5.53548H8.77948H8.77671ZM9.95007 8.68835L10.389 8.68559L10.3808 8.2411H9.95283L9.95007 8.68835ZM8.37088 8.68559L8.81537 8.68835L8.80155 8.23834L8.37364 8.24386L8.37088 8.68559ZM3.66364 5.53272H4.08882L4.09158 5.08546L3.65262 5.0827L3.66364 5.53548V5.53272ZM9.94731 7.10639L10.3946 7.10087V6.66466H9.95007V7.10639H9.94731ZM8.82366 7.10915V6.66742L8.36812 6.67846V7.10639L8.82366 7.10915ZM4.09434 7.11468V6.66466H3.64433L3.64156 7.11192L4.09158 7.11468H4.09434ZM6.79442 7.11192H7.2472V6.65362L6.79169 6.65086V7.10915L6.79442 7.11192ZM13.4784 5.53272H13.5502V5.07718H13.0947V5.53548L13.4757 5.53272H13.4784Z" fill="white" />
            </Svg>
            {cartCount > 0 && (
              <View style={styles.badge}>
                <AppText style={styles.badgeText}>{cartCount}</AppText>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>

      <Spinner visible={submittingReview || isUploading} color={COLORS.primary} />

      {loading ? (
        <View style={{ flex: 1, backgroundColor: COLORS.milky }}>
          <Spinner visible={true} color={COLORS.primary} />
        </View>
      ) : !product ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <AppText style={{ color: COLORS.darkSlate, fontSize: 16 }}>Product not found.</AppText>
        </View>
      ) : (
        <KeyboardAwareScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} bottomOffset={40}>
          <AppText style={styles.topTitle}>{product.title}</AppText>

          <View style={styles.imageContainer}>
            <Image
              source={selectedImage ? { uri: selectedImage } : product.images?.[0] ? { uri: product.images[0] } : require('@/assets/images/icon.png')}
              style={styles.mainImage}
              contentFit="cover"
            />
          </View>

          <View style={styles.thumbnailsRow}>
            <View style={styles.thumbnailsLeft}>
              {product.images?.map((img: string, idx: number) => {
                const isSelected = selectedImage ? selectedImage === img : idx === 0;
                return (
                  <TouchableOpacity key={idx} onPress={() => setSelectedImage(img)}>
                    <Image
                      source={{ uri: img }}
                      style={[styles.thumbnail, isSelected && styles.thumbnailSelected]}
                      contentFit="cover"
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
            {product.qty !== undefined && product.qty !== null && (
              <AppText style={styles.qtyText}>qty: {product.qty} remaining</AppText>
            )}
          </View>

          <View style={styles.content}>
            <AppText style={styles.sectionTitle}>Description</AppText>
            <AppText style={styles.description}>{product.description || 'No description provided.'}</AppText>

            <AppText style={styles.price}>₦{product.price?.toLocaleString()}</AppText>

            <TouchableOpacity
              style={[styles.addBtn, (isInCart || (product?.qty !== undefined && product.qty <= 0)) && styles.addedBtn]}
              onPress={handleAddToCart}
              disabled={isInCart || (product?.qty !== undefined && product.qty <= 0)}
            >
              {!(isInCart || (product?.qty !== undefined && product.qty <= 0)) && <Ionicons name="cart" size={20} color={COLORS.white} />}
              {isInCart && <Ionicons name="checkmark-circle" size={18} color={COLORS.white} />}
              <AppText style={styles.addBtnText}>{product?.qty !== undefined && product.qty <= 0 ? 'Out of stock' : isInCart ? 'Added to cart' : 'add to cart'}</AppText>
            </TouchableOpacity>

            {/*
            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.primaryActionBtn} onPress={handleSendMessage}>
                <AppText style={styles.primaryActionText}>Send Message</AppText>
              </TouchableOpacity>
              <TouchableOpacity style={styles.secondaryActionBtn}>
                <AppText style={styles.secondaryActionText}>Share link</AppText>
              </TouchableOpacity>
            </View>
            */}

            <View style={styles.divider} />

            <View style={styles.metaRow}>
              <View style={styles.metaCol}>
                <AppText style={styles.metaLabel}>Location</AppText>
                <AppText style={styles.metaValue}>- {product.location ? product.location : 'Not Specified'}</AppText>
              </View>
              <View style={styles.verticalDivider} />
              <View style={styles.metaCol}>
                <AppText style={styles.metaLabel}>Delivery type</AppText>
                <AppText style={styles.metaValue}>- {product.deliveryType ? product.deliveryType : 'Physical'}</AppText>
              </View>
            </View>

            {product.reviews && product.reviews.length > 0 && (
              <>
                <View style={styles.reviewHeader}>
                  <Ionicons name="star-outline" size={28} color={COLORS.black} />
                  <AppText style={styles.reviewTitle}>Review</AppText>
                </View>

                {(showAllReviews ? product.reviews : product.reviews.slice(0, 3)).map((review: any) => (
                  <MarketplaceReviewCard key={review.id} review={review} />
                ))}

                {product.reviews.length > 3 && (
                  <TouchableOpacity
                    style={styles.seeMoreReview}
                    onPress={() => setShowAllReviews(!showAllReviews)}
                  >
                    <AppText style={styles.seeMoreText}>{showAllReviews ? 'See Less' : 'See More Review'}</AppText>
                    <Ionicons name={showAllReviews ? 'chevron-up' : 'chevron-down'} size={32} color="#1A1D24" />
                  </TouchableOpacity>
                )}
              </>
            )}

            {!hasReviewed && (
              <>
                <View style={styles.addReviewHeader}>
                  <AppText style={styles.addReviewTitle}>Add Review</AppText>
                  <TouchableOpacity onPress={handlePickReviewImage}>
                    <AppText style={styles.addReviewLink}>{reviewImage ? 'change image' : 'add image'}</AppText>
                  </TouchableOpacity>
                </View>

                {reviewImage && (
                  <View style={{ marginBottom: 10 }}>
                    <Image source={{ uri: reviewImage.fileUri }} style={{ width: 80, height: 80, borderRadius: 8, backgroundColor: COLORS.milky }} contentFit="cover" />
                    <TouchableOpacity onPress={() => setReviewImage(null)} style={{ position: 'absolute', top: -5, left: -5, backgroundColor: 'red', borderRadius: 10, width: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}>
                      <Ionicons name="close" size={14} color="white" />
                    </TouchableOpacity>
                  </View>
                )}

                <View style={{ flexDirection: 'row', marginBottom: 10, gap: 5 }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <TouchableOpacity key={star} onPress={() => setRating(star)}>
                      <Ionicons
                        name="star"
                        size={24}
                        color={star <= rating ? '#FBBF24' : COLORS.grey}
                      />
                    </TouchableOpacity>
                  ))}
                </View>

                <View style={styles.reviewInputBox}>
                  <TextInput
                    style={styles.reviewTextInput}
                    placeholder="Add your review"
                    placeholderTextColor={COLORS.grey}
                    value={reviewText}
                    onChangeText={setReviewText}
                    onSubmitEditing={handleSubmitReview}
                    returnKeyType="send"
                    editable={!submittingReview}
                  />
                </View>
                <TouchableOpacity
                  style={[styles.submitReviewBtn, submittingReview && { opacity: 0.7 }]}
                  onPress={handleSubmitReview}
                  disabled={submittingReview}
                >
                  <AppText style={styles.submitReviewText}>
                    {isUploading ? 'Uploading Image...' : submittingReview ? 'Submitting...' : 'Submit Review'}
                  </AppText>
                </TouchableOpacity>
              </>
            )}
          </View>
        </KeyboardAwareScrollView>
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    overflow: 'hidden',
  },
  backBtn: { padding: 5 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerTitle: { fontWeight: 'bold', fontSize: 20, color: COLORS.white },
  cartBtn: { padding: 5 },
  badge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: COLORS.red,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: COLORS.white, fontSize: 10, fontWeight: 'bold' },
  container: { flex: 1 },
  scrollContent: { paddingBottom: 100 },
  topTitle: { fontWeight: 'bold', fontSize: 22, color: COLORS.black, paddingHorizontal: 20, paddingTop: 20, paddingBottom: 15 },
  imageContainer: { width: width - 40, height: (width - 40) * 0.65, backgroundColor: COLORS.white, marginHorizontal: 20, borderRadius: 6, overflow: 'hidden' },
  mainImage: { width: '100%', height: '100%' },
  thumbnailsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 15 },
  thumbnailsLeft: { flexDirection: 'row', gap: 8 },
  thumbnail: { width: 45, height: 45, borderRadius: 4, backgroundColor: COLORS.white },
  thumbnailSelected: { borderWidth: 2, borderColor: '#CBD5E1' },
  qtyText: { fontWeight: 'bold', fontSize: 14, color: COLORS.black },
  content: { padding: 20 },
  sectionTitle: { fontWeight: 'bold', fontSize: 16, color: COLORS.black, marginBottom: 5 },
  description: { fontWeight: '400', fontSize: 15, color: COLORS.darkSlate, lineHeight: 22, marginBottom: 15 },
  price: { fontWeight: 'bold', fontSize: 24, color: COLORS.black, marginBottom: 20 },
  addBtn: {
    width: '100%',
    height: 48,
    borderRadius: 8,
    backgroundColor: '#1A1D24',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 15,
  },
  addBtnText: { fontWeight: 'bold', fontSize: 16, color: COLORS.white },
  addedBtn: { backgroundColor: COLORS.primary },
  actionRow: { flexDirection: 'row', gap: 15 },
  primaryActionBtn: {
    flex: 1,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#1A1D24',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryActionText: { fontWeight: 'bold', fontSize: 15, color: COLORS.white },
  secondaryActionBtn: {
    flex: 1,
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryActionText: { fontWeight: 'bold', fontSize: 15, color: COLORS.black },
  divider: { height: 1, backgroundColor: COLORS.black, marginVertical: 25 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  metaCol: { flex: 1 },
  metaLabel: { fontWeight: 'bold', fontSize: 15, color: COLORS.black, marginBottom: 5 },
  metaValue: { fontSize: 14, color: COLORS.darkSlate },
  verticalDivider: { width: 1, height: '100%', backgroundColor: COLORS.black, marginHorizontal: 20 },
  reviewHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 15 },
  reviewTitle: { fontWeight: 'bold', fontSize: 22, color: COLORS.black },
  seeMoreReview: { alignItems: 'center', paddingVertical: 10, marginBottom: 20 },
  seeMoreText: { fontWeight: 'bold', fontSize: 15, color: '#1A1D24', marginBottom: 2 },
  addReviewHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10, marginTop: 10 },
  addReviewTitle: { fontWeight: 'bold', fontSize: 24, color: COLORS.black },
  addReviewLink: { fontWeight: 'bold', fontSize: 14, color: 'red' },
  reviewInputBox: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 15,
    backgroundColor: '#F9FAFB',
  },
  reviewTextInput: {
    fontSize: 14,
    color: COLORS.black,
  },
  submitReviewBtn: {
    backgroundColor: '#1A1D24',
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
  },
  submitReviewText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 15,
  },
});
