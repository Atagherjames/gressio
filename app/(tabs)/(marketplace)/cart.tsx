import { checkoutMarketplace } from '@/api/routes/marketplace';
import { verifyPayment } from '@/api/routes/payments';
import FlutterwaveCheckout from '@/components/FlutterwaveCheckout';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { useMarketplaceStore } from '@/store/marketplaceStore';
import * as Burnt from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import Svg, { Defs, Rect } from 'react-native-svg';

export default function Cart() {
  const { cart, removeFromCart, clearCart, getCartTotal } = useMarketplaceStore();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [paymentConfig, setPaymentConfig] = useState<{ txRef: string; amount: number } | null>(null);
  const [agreed, setAgreed] = useState(false);

  const totalAmount = getCartTotal();

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setIsCheckingOut(true);
    try {
      const items = cart.map(item => ({ productId: item.id, qty: item.qty }));
      const res = await checkoutMarketplace(items);
      setPaymentConfig({ txRef: res.txRef, amount: res.amount });
    } catch (error: any) {
      Burnt.toast({ title: 'Error', message: error.response?.data?.message || 'Failed to initialize checkout', preset: 'error' });
      setIsCheckingOut(false);
    }
  };

  const handlePaymentSuccess = async (data: any) => {
    setIsCheckingOut(true);
    try {
      await verifyPayment({ txRef: paymentConfig!.txRef, flwTransactionId: data.transaction_id?.toString() });
      clearCart();
      setPaymentConfig(null);
      setIsCheckingOut(false);
      router.navigate('/(tabs)/(marketplace)/payment-success');
    } catch (error: any) {
      Burnt.toast({ title: 'Payment Failed', message: error.response?.data?.message || 'Payment verification failed', preset: 'error' });
      setIsCheckingOut(false);
    }
  };

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <Spinner visible={isCheckingOut} color={COLORS.primary} />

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
        <TouchableOpacity style={styles.cartBtn}>
          <Ionicons name="cart" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <ScrollView style={[styles.container, { flex: 1 }]} contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        <View style={styles.cartHeaderRow}>
          <Ionicons name="cart" size={32} color={COLORS.black} />
          <AppText style={styles.cartHeaderText}>My Cart</AppText>
        </View>

        {cart.length === 0 ? (
          <AppText style={styles.emptyText}>Your cart is empty.</AppText>
        ) : (
          cart.map((item) => {
            const imgUri = item.image || (item as any).images?.[0];
            return (
              <View key={item.id} style={styles.cartItem}>
                {imgUri ? (
                  <Image
                    source={{ uri: imgUri }}
                    style={styles.itemImage}
                    contentFit="cover"
                  />
                ) : (
                  <View style={[styles.itemImage, { justifyContent: 'center', alignItems: 'center' }]}>
                    <Ionicons name="image-outline" size={30} color={COLORS.grey} />
                  </View>
                )}

                <View style={styles.itemRightContent}>
                  <View style={styles.titleRow}>
                    <View style={styles.titleWrapper}>
                      <AppText style={styles.itemTitle} numberOfLines={2}>{item.title}</AppText>
                    </View>
                    <AppText style={styles.itemPrice}>₦{item.price.toLocaleString()}</AppText>
                  </View>

                  <View style={styles.cartItemActions}>
                    <TouchableOpacity style={styles.viewProductBtn} onPress={() => router.navigate({ pathname: '/(tabs)/(marketplace)/details', params: { id: item.id } })}>
                      <AppText style={styles.viewProductText}>View Product</AppText>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.removeProductBtn} onPress={() => removeFromCart(item.id)}>
                      <AppText style={styles.removeProductText}>Remove Cart</AppText>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })
        )}

        {cart.length > 0 && !paymentConfig && (
          <View style={styles.bottomBar}>
            <TouchableOpacity style={styles.checkboxRow} onPress={() => setAgreed(!agreed)}>
              <View style={[styles.checkbox, agreed && styles.checkboxActive]}>
                {agreed && <Ionicons name="checkmark" size={16} color={COLORS.black} />}
              </View>
              <AppText style={styles.checkboxText}>I agree that my product is true and authentic</AppText>
            </TouchableOpacity>

            <AppText style={styles.totalAmount}>TOTAL: ₦{totalAmount.toLocaleString()}</AppText>

            <TouchableOpacity
              style={[styles.payBtn, (!agreed || isCheckingOut) && { opacity: 0.5 }]}
              onPress={handleCheckout}
              disabled={!agreed || isCheckingOut}
            >
              <AppText style={styles.payBtnText}>MAKE PAYMENT</AppText>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {paymentConfig && (
        <FlutterwaveCheckout
          txRef={paymentConfig.txRef}
          amount={paymentConfig.amount}
          onSuccess={handlePaymentSuccess}
          onCancel={() => {
            setPaymentConfig(null);
            setIsCheckingOut(false);
          }}
        />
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
    paddingHorizontal: 15,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  cartBtn: {
    padding: 5,
  },
  container: { padding: 20 },
  cartHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 },
  cartHeaderText: { fontWeight: 'bold', fontSize: 24, color: COLORS.black },
  emptyText: { fontWeight: '500', fontSize: 16, color: COLORS.grey, textAlign: 'center', marginTop: 50 },

  cartItem: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    padding: 10,
    marginBottom: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: 6,
  },
  itemImage: { width: 60, height: 60, marginRight: 10, borderRadius: 6 },
  itemRightContent: { flex: 1 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  titleWrapper: { flex: 1, marginRight: 10 },
  itemTitle: { fontWeight: 'bold', fontSize: 15, color: COLORS.black },
  itemPrice: { fontWeight: 'bold', fontSize: 14, color: COLORS.black },
  cartItemActions: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  viewProductBtn: {
    borderWidth: 1,
    borderColor: '#000',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewProductText: { fontWeight: '600', fontSize: 12, color: COLORS.black },
  removeProductBtn: {
    backgroundColor: '#FF0000',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeProductText: { fontWeight: '600', fontSize: 12, color: COLORS.white },

  bottomBar: {
    backgroundColor: COLORS.milky,
    padding: 20,
    paddingBottom: 30,
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#EFEFEF',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 15,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: COLORS.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: 'transparent',
  },
  checkboxText: {
    fontStyle: 'italic',
    fontSize: 14,
    color: COLORS.black,
  },
  totalAmount: { fontWeight: 'bold', fontSize: 20, color: COLORS.black, marginBottom: 15 },
  payBtn: {
    backgroundColor: '#111827',
    paddingVertical: 15,
    width: '100%',
    borderRadius: 8,
    alignItems: 'center',
  },
  payBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
