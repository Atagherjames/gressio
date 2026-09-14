import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useMarketplaceStore } from '@/store/marketplaceStore';
import * as Burnt from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

export default function MarketplaceProductCard({ item }: { item: any }) {
  const addToCart = useMarketplaceStore((state: any) => state.addToCart);
  const cart = useMarketplaceStore((state: any) => state.cart);

  const isInCart = cart.some((c: any) => c.id === item.id);

  const handleAddToCart = () => {
    if (item.qty !== undefined && item.qty <= 0) return;
    addToCart({ ...item, qty: 1 });
    Burnt.toast({
      title: 'Added to Cart',
      message: `${item.title} added to your cart`,
      preset: 'done',
    });
  };

  return (
    <View style={styles.card}>
      <Image
        source={item.images?.[0] ? { uri: item.images[0] } : require('@/assets/images/icon.png')}
        style={styles.cardImage}
        contentFit="cover"
      />
      <View style={styles.cardContent}>
        <AppText style={styles.title} numberOfLines={1}>{item.title}</AppText>
        <AppText style={styles.description} numberOfLines={2}>
          {item.description || 'No description available for this product.'}
        </AppText>
        <AppText style={styles.price}>₦{item.price?.toLocaleString()}</AppText>

        <TouchableOpacity
          style={styles.viewBtn}
          onPress={() => router.navigate({ pathname: '/(tabs)/(marketplace)/details', params: { id: item.id } })}
        >
          <AppText style={styles.viewBtnText}>View Product</AppText>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.addBtn, (isInCart || (item.qty !== undefined && item.qty <= 0)) && styles.addedBtn]}
          onPress={handleAddToCart}
          disabled={isInCart || (item.qty !== undefined && item.qty <= 0)}
        >
          {!(isInCart || (item.qty !== undefined && item.qty <= 0)) && (
            <Svg width="17" height="17" viewBox="0 0 17 17" fill="none">
              <Path fillRule="evenodd" clipRule="evenodd" d="M0.59635 0.0220851L0.833778 0.0662595C1.3611 0.162889 1.6151 0.209823 1.84425 0.461059C2.04303 0.676405 2.0955 0.927641 2.19765 1.39974L2.53723 2.88508L16.1261 2.92649C16.369 2.92649 16.5705 3.11146 16.5954 3.3489L16.5927 3.46485C16.5264 4.11917 15.7064 6.33336 15.0355 8.15275C14.6518 9.19359 14.3122 10.1047 14.2101 10.4553C14.1548 10.6403 13.9975 10.7673 13.8152 10.7894C12.4928 10.9522 9.26538 11.0682 6.73369 11.1593L4.50847 11.2449L3.89554 11.2532C3.19429 11.2532 2.52343 11.2559 2.36882 11.6618L2.355 11.6921C2.30807 11.8247 2.28598 11.9406 2.28598 12.04C2.28598 12.1615 2.32187 12.2609 2.3826 12.3382C2.45439 12.4293 2.57036 12.5011 2.7084 12.5563C2.89613 12.6281 3.12805 12.664 3.37101 12.664L5.07442 12.6474C7.94017 12.6115 12.849 12.5535 13.3073 12.8848C13.4425 12.9842 13.5115 13.1416 13.5005 13.2962C13.4453 14.1465 13.0008 14.1493 12.0897 14.1106C12.1781 14.2929 12.225 14.4944 12.2305 14.6959C12.236 14.892 12.2002 15.0935 12.1284 15.2785C12.0566 15.4662 11.9434 15.6401 11.7943 15.7837L11.7777 15.7975C11.4244 16.1288 10.897 16.2834 10.251 16.0432C9.66569 15.8279 9.40343 15.3144 9.40343 14.7898C9.40343 14.591 9.43932 14.3895 9.51111 14.2073L9.56078 14.0913H5.73703L5.78398 14.2376C5.91373 14.6628 5.87507 15.0383 5.7315 15.3447C5.64316 15.5325 5.51617 15.6898 5.36709 15.8141C5.22076 15.9356 5.04957 16.0267 4.86459 16.0819C4.52777 16.1868 4.14956 16.1702 3.81826 16.0129C3.26609 15.7533 3.02588 15.2426 3.03692 14.7373C3.03968 14.5441 3.08388 14.3481 3.16118 14.1686L3.19154 14.0996C2.29979 14.0582 1.57093 13.8318 1.08779 12.9069C0.908333 12.5646 0.825488 12.225 0.825488 11.9102C0.825488 11.521 0.944216 11.1648 1.14852 10.8639C1.3473 10.574 1.62892 10.3338 1.96022 10.1599C2.18661 10.0412 2.4406 9.95282 2.7084 9.90036C2.53999 9.05002 2.12863 7.25548 1.71727 5.51615C1.2921 3.72989 0.872421 2.02369 0.720575 1.51294L0.364449 1.42183C0.146343 1.37213 0 1.17612 0 0.96077V0.472103C0 0.209823 0.212607 0 0.472126 0C0.513539 0 0.554935 0.005521 0.593587 0.0165644L0.59635 0.0220851ZM3.8707 8.68835L4.08329 8.68283L4.075 8.2411L3.7796 8.24662L3.8707 8.68835ZM13.0919 8.67731L13.3183 8.68559C13.3431 8.64694 13.3707 8.58897 13.3984 8.52271L13.4812 8.2549L13.0947 8.26319L13.0919 8.68007V8.67731ZM13.0919 7.09535L13.5502 7.10087V6.6757L13.0919 6.70331V7.09535ZM11.5072 7.10915L11.9544 7.10364L11.9434 6.6619L11.5072 6.65914L11.4989 6.88277L11.5072 7.10915ZM7.05119 8.7132L7.24171 8.70492L7.23618 8.2549L6.79442 8.26319L6.79169 8.70216L7.04843 8.7132H7.05119ZM11.5237 8.68007L11.9655 8.66351L11.96 8.2411L11.5265 8.23834L11.5237 8.68283V8.68007ZM11.5403 5.53272L11.9655 5.52444L11.9683 5.08822L11.5265 5.0827L11.5403 5.52995V5.53272ZM5.19868 7.10915L5.65146 7.10087L5.64317 6.6619L5.19868 6.65638L5.18762 6.90209L5.19592 7.10915H5.19868ZM5.46371 5.541L5.66248 5.52995L5.66524 5.08822L5.22352 5.0827L5.23733 5.53824L5.46371 5.54376V5.541ZM6.79994 5.53548L7.24171 5.54376L7.24444 5.09098L6.89107 5.07166L6.79442 5.08546L6.79994 5.53824V5.53548ZM5.21799 8.68007L5.66524 8.66351L5.65972 8.2411L5.22352 8.23558L5.22075 8.68283L5.21799 8.68007ZM10.3697 5.53548H10.389L10.3918 5.0827L9.9556 5.07994L9.96665 5.53548L10.3697 5.53824V5.53548ZM8.77671 5.53548H8.81261L8.81813 5.08822L8.37641 5.09927L8.38466 5.53548H8.77948H8.77671ZM9.95007 8.68835L10.389 8.68559L10.3808 8.2411H9.95283L9.95007 8.68835ZM8.37088 8.68559L8.81537 8.68835L8.80155 8.23834L8.37364 8.24386L8.37088 8.68559ZM3.66364 5.53272H4.08882L4.09158 5.08546L3.65262 5.0827L3.66364 5.53548V5.53272ZM9.94731 7.10639L10.3946 7.10087V6.66466H9.95007V7.10639H9.94731ZM8.82366 7.10915V6.66742L8.36812 6.67846V7.10639L8.82366 7.10915ZM4.09434 7.11468V6.66466H3.64433L3.64156 7.11192L4.09158 7.11468H4.09434ZM6.79442 7.11192H7.2472V6.65362L6.79169 6.65086V7.10915L6.79442 7.11192ZM13.4784 5.53272H13.5502V5.07718H13.0947V5.53548L13.4757 5.53272H13.4784Z" fill="white" />
            </Svg>
          )}
          {isInCart && <Ionicons name="checkmark-circle" size={18} color={COLORS.white} />}
          <AppText style={styles.addBtnText}>{item.qty !== undefined && item.qty <= 0 ? 'Out of stock' : isInCart ? 'Added to cart' : 'add to cart'}</AppText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    marginBottom: 20,
    backgroundColor: COLORS.white,
    borderRadius: 6,
    overflow: 'hidden',
  },
  cardImage: { width: '100%', height: 220, backgroundColor: COLORS.milky },
  cardContent: { padding: 16 },
  title: { fontWeight: 'bold', fontSize: 16, color: COLORS.black, marginBottom: 6 },
  description: { fontSize: 14, color: COLORS.black, marginBottom: 12, lineHeight: 20 },
  price: { fontWeight: 'bold', fontSize: 18, color: COLORS.black, marginBottom: 16 },
  viewBtn: {
    width: '100%',
    height: 48,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: COLORS.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  viewBtnText: { fontWeight: 'bold', fontSize: 15, color: COLORS.black },
  addBtn: {
    width: '100%',
    height: 48,
    borderRadius: 8,
    backgroundColor: '#1A1D24', // Dark color from screenshot
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  addBtnText: { fontWeight: 'bold', fontSize: 15, color: COLORS.white },
  addedBtn: { backgroundColor: COLORS.primary },
});
