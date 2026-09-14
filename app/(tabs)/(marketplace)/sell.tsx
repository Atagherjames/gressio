import { createMarketplaceProduct } from '@/api/routes/marketplace';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import TermsModal from '@/components/TermsModal';
import COLORS from '@/constants/colors';
import { useFileUpload } from '@/hooks/useFileUpload';
import * as Burnt from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';
import { useQueryClient } from '@tanstack/react-query';

export default function SellProduct() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [type, setType] = useState<'PHYSICAL' | 'DIGITAL'>('PHYSICAL');
  const [location, setLocation] = useState('');
  const [deliveryType, setDeliveryType] = useState('Door Delivery');
  const [quantity, setQuantity] = useState('1');
  const [imageFile, setImageFile] = useState<{ fileUri: string, fileName: string, fileExt: string, mimeType: string } | null>(null);
  const [digitalFile, setDigitalFile] = useState<{ fileUri: string, fileName: string, fileExt: string, mimeType: string } | null>(null);
  const [agreedAuthentic, setAgreedAuthentic] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [termsVisible, setTermsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const queryClient = useQueryClient();
  const { uploadFile, pickImage, pickDocument, isUploading } = useFileUpload({ folderPath: 'MARKETPLACE', showSuccessToast: false });

  const handlePickImage = async () => {
    const res = await pickImage([1, 1], false);
    if (res) {
      setImageFile(res);
    }
  };

  const handlePickDocument = async () => {
    const res = await pickDocument();
    if (res) {
      setDigitalFile(res);
    }
  };

  const handleSubmit = async () => {
    if (!title || !price) {
      Burnt.toast({ title: 'Error', message: 'Title and price are required', preset: 'error' });
      return;
    }
    
    if (!agreedAuthentic || !agreedTerms) {
      Burnt.toast({ title: 'Error', message: 'You must agree to the terms and confirm authenticity', preset: 'error' });
      return;
    }

    setIsSubmitting(true);
    try {
      let finalImageUrl: string | null = null;
      let finalDigitalUrl: string | null = null;
      
      if (imageFile) {
        finalImageUrl = await uploadFile(imageFile.fileUri, imageFile.fileName, imageFile.fileExt, imageFile.mimeType);
      }
      
      if (type === 'DIGITAL' && digitalFile) {
        finalDigitalUrl = await uploadFile(digitalFile.fileUri, digitalFile.fileName, digitalFile.fileExt, digitalFile.mimeType);
      }

      await createMarketplaceProduct({
        title,
        description: description || undefined,
        price: Number(price),
        type,
        images: finalImageUrl ? [finalImageUrl] : [],
        digitalFileUrl: finalDigitalUrl || undefined,
        location: location || undefined,
        deliveryType: deliveryType || undefined,
        qty: parseInt(quantity) || 1,
      });

      queryClient.invalidateQueries({ queryKey: ['marketplaceProducts'] });
      Burnt.toast({ title: 'Success', message: 'Product listed successfully!', preset: 'done' });
      router.back();
    } catch (error: any) {
      Burnt.toast({ title: 'Error', message: error.response?.data?.message || 'Failed to list product', preset: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <Spinner visible={isSubmitting || isUploading} color={COLORS.primary} />
      <View style={[styles.header, { backgroundColor: COLORS.primary }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <AppText style={styles.backText}>back</AppText>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Ionicons name="storefront-outline" size={20} color={COLORS.white} />
          <AppText style={styles.headerTitle}>Sell</AppText>
        </View>
        <TouchableOpacity onPress={() => router.navigate('/(tabs)/(marketplace)/cart' as any)}>
          <Ionicons name="cart" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <KeyboardAwareScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 130 }} showsVerticalScrollIndicator={false}>

        <View style={styles.titleSection}>
          <AppText style={styles.mainTitle}>Have something to sell?</AppText>
          <AppText style={styles.subTitle}>sell to the right people</AppText>
        </View>

        <AppText style={styles.label}>Product Title</AppText>
        <CustomInput
          placeholder="Title of product"
          value={title}
          onChangeText={setTitle}
        />

        <AppText style={styles.label}>Product description</AppText>
        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            placeholder="Description"
            placeholderTextColor={COLORS.black}
            value={description}
            onChangeText={setDescription}
            multiline={true}
            textAlignVertical="top"
          />
          <AppText style={styles.wordCount}>50/50 words</AppText>
        </View>

        <AppText style={styles.label}>Product Type</AppText>
        <View style={styles.typeRow}>
          <TouchableOpacity
            style={[styles.typeBtn, type === 'PHYSICAL' && styles.typeBtnActive]}
            onPress={() => setType('PHYSICAL')}
          >
            <AppText style={[styles.typeBtnText, type === 'PHYSICAL' && styles.typeBtnTextActive]}>Physical Product</AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.typeBtn, type === 'DIGITAL' && styles.typeBtnActive]}
            onPress={() => setType('DIGITAL')}
          >
            <AppText style={[styles.typeBtnText, type === 'DIGITAL' && styles.typeBtnTextActive]}>Digital Product</AppText>
          </TouchableOpacity>
        </View>

        {type === 'DIGITAL' && (
          <>
            <AppText style={styles.label}>Thumbnail</AppText>
            <TouchableOpacity style={styles.thumbnailBtn} onPress={handlePickImage}>
              <AppText style={styles.thumbnailText}>+ add image</AppText>
            </TouchableOpacity>
          </>
        )}

        <AppText style={styles.label}>Product price</AppText>
        <CustomInput
          placeholder="price in naira"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />
        <AppText style={styles.feeText}>
          <AppText style={styles.feeRed}>5% fees</AppText> on all product sold
        </AppText>

        <AppText style={styles.label}>Quantity</AppText>
        <CustomInput
          placeholder="Available quantity (e.g. 1)"
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="numeric"
        />

        <AppText style={styles.label}>Product Image</AppText>
        <TouchableOpacity style={styles.uploadBlock} onPress={handlePickImage}>
          {imageFile ? (
            <Image source={{ uri: imageFile.fileUri }} style={styles.previewImage} />
          ) : (
            <View style={styles.uploadPlaceholder}>
              <View style={styles.addIconBox}>
                <Ionicons name="add" size={24} color={COLORS.black} />
              </View>
              <AppText style={styles.uploadText}>add cover image</AppText>
            </View>
          )}
        </TouchableOpacity>

        {type === 'DIGITAL' && (
          <>
            <AppText style={styles.label}>Digital File (PDF, ZIP, etc.)</AppText>
            <TouchableOpacity style={styles.uploadBlock} onPress={handlePickDocument}>
              {digitalFile ? (
                <View style={styles.uploadPlaceholder}>
                  <Ionicons name="document-text-outline" size={40} color={COLORS.primary} style={{ marginBottom: 10 }} />
                  <AppText style={styles.uploadText}>{digitalFile.fileName}</AppText>
                </View>
              ) : (
                <View style={styles.uploadPlaceholder}>
                  <View style={styles.addIconBox}>
                    <Ionicons name="document-attach-outline" size={24} color={COLORS.black} />
                  </View>
                  <AppText style={styles.uploadText}>add digital file</AppText>
                </View>
              )}
            </TouchableOpacity>
          </>
        )}

        <View style={styles.checkboxes}>
          <TouchableOpacity style={styles.checkRow} onPress={() => setAgreedAuthentic(!agreedAuthentic)}>
            <Ionicons name={agreedAuthentic ? "checkbox" : "square-outline"} size={24} color={agreedAuthentic ? COLORS.primary : COLORS.black} />
            <AppText style={styles.checkText}>I agree that my product is true and authentic</AppText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.checkRow} onPress={() => setAgreedTerms(!agreedTerms)}>
            <Ionicons name={agreedTerms ? "checkbox" : "square-outline"} size={24} color={agreedTerms ? COLORS.primary : COLORS.black} />
            <AppText style={styles.checkText}>
              I agree to the{' '}
              <AppText 
                style={styles.checkRed} 
                onPress={() => setTermsVisible(true)}
              >
                terms and condition
              </AppText>
            </AppText>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.submitBtn, { opacity: (!agreedAuthentic || !agreedTerms || isSubmitting || isUploading) ? 0.5 : 1 }]}
          onPress={handleSubmit}
          disabled={!agreedAuthentic || !agreedTerms || isSubmitting || isUploading}
        >
          <AppText style={styles.submitBtnText}>SUBMIT FOR REVIEW</AppText>
        </TouchableOpacity>

        <TermsModal visible={termsVisible} onClose={() => setTermsVisible(false)} />
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 15,
  },
  backBtn: { padding: 5 },
  backText: { color: COLORS.white, fontStyle: 'italic', fontSize: 16 },
  headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerTitle: { fontWeight: 'bold', fontSize: 18, color: COLORS.white },
  container: { padding: 20 },

  titleSection: { marginBottom: 20 },
  mainTitle: { fontWeight: 'bold', fontSize: 28, color: COLORS.black },
  subTitle: { fontStyle: 'italic', fontSize: 16, color: '#9d8bfb', marginTop: 2 },

  label: { fontWeight: 'bold', fontSize: 16, color: COLORS.black, marginBottom: 8, marginTop: 15 },
  input: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 15,
    height: 48,
    fontSize: 16,
    color: COLORS.black,
    fontWeight: '500',
  },
  textAreaContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 15,
    height: 150,
  },
  textArea: {
    flex: 1,
    fontSize: 16,
    color: COLORS.black,
    fontWeight: '500',
  },
  wordCount: {
    alignSelf: 'flex-end',
    fontSize: 12,
    color: COLORS.grey,
    marginTop: 5,
  },

  typeRow: { flexDirection: 'row', gap: 10 },
  typeBtn: {
    flex: 1,
    height: 40,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  typeBtnActive: { backgroundColor: '#aca1fb' },
  typeBtnText: { fontWeight: 'bold', fontSize: 14, color: COLORS.black },
  typeBtnTextActive: { color: COLORS.white },

  thumbnailBtn: {
    backgroundColor: COLORS.white,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbnailText: { fontWeight: '600', color: COLORS.grey, fontSize: 14 },

  feeText: { fontSize: 12, color: COLORS.black, marginTop: 5 },
  feeRed: { color: 'red', fontWeight: 'bold' },

  uploadBlock: {
    width: '100%',
    height: 160,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  addIconBox: {
    width: 32,
    height: 32,
    borderWidth: 1.5,
    borderColor: COLORS.black,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  uploadText: { fontWeight: '600', color: COLORS.black, fontSize: 14 },
  previewImage: { width: '100%', height: '100%' },

  checkboxes: { marginTop: 25, gap: 12 },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  checkText: { fontStyle: 'italic', fontSize: 15, color: COLORS.black },
  checkRed: { color: 'red' },

  submitBtn: {
    backgroundColor: '#0f172a',
    height: 50,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  submitBtnText: { fontWeight: 'bold', color: COLORS.white, fontSize: 16 },
});
