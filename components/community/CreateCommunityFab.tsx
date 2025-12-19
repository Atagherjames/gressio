// components/community/CreateCommunityFab.tsx
import COLORS from '@/constants/colors';
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

type Props = {
  visible: boolean;
  tabBarHeight: number;
  onPress: () => void;
};

const CreateCommunityFab: React.FC<Props> = ({
  visible,
  tabBarHeight,
  onPress,
}) => {
  if (!visible) return null;

  return (
    <TouchableOpacity
      style={[styles.fab, { bottom: tabBarHeight + 16 }]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <Ionicons name="add" size={26} color={COLORS.black} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 24,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#BFC3FF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    borderWidth: 2,
    borderColor: COLORS.black, 
  },
});

export default CreateCommunityFab;
