import Bulb from '@/assets/images/icons/bulb.svg';
import Cart from '@/assets/images/icons/cart.svg';
import ClipBoardList from '@/assets/images/icons/clipboard-list.svg';
import ClipBoard from '@/assets/images/icons/clipboard.svg';
import Goals from '@/assets/images/icons/sparkles.svg';
import React from 'react';

export const getCategoryStyling = (type: string) => {
  const typeLower = type.toLowerCase();
  if (typeLower.includes('buy') || typeLower.includes('cart') || typeLower.includes('shop')) {
    return { bg: '#60D889', icon: <Cart width={24} height={24} color="#FFFFFF" /> };
  }
  if (typeLower.includes('goal')) {
    return { bg: '#F8C715', icon: <Goals width={24} height={24} color="#FFFFFF" /> };
  }
  if (typeLower.includes('guide') || typeLower.includes('instruct')) {
    return { bg: '#CE3A54', icon: <ClipBoardList width={24} height={24} color="#FFFFFF" /> };
  }
  if (typeLower.includes('routine') || typeLower.includes('task')) {
    return { bg: '#DEDC52', icon: <ClipBoard width={24} height={24} color="#FFFFFF" /> };
  }
  // Default (Ideas, notes, general)
  return { bg: '#6A3EA1', icon: <Bulb width={24} height={24} color="#FFFFFF" /> };
};
