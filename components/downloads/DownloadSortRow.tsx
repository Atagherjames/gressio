// components/downloads/DownloadsSortRow.tsx
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '@/components/ui/AppText';

type Props = {
  isGrid: boolean;
  onChangeView: (value: boolean) => void;
};

const DownloadsSortRow: React.FC<Props> = ({ isGrid, onChangeView }) => {
  return (
    <View style={styles.sortRow}>
      <TouchableOpacity style={styles.sortLeft}>
        <AppText style={styles.sortLabel}>Sort by Date</AppText>
        <Ionicons name="chevron-down" size={18} color="#4E4765" />
      </TouchableOpacity>

      <View style={styles.viewToggle}>
        <TouchableOpacity onPress={() => onChangeView(false)}>
          <Ionicons
            name="list"
            size={20}
            color={!isGrid ? COLORS.primary : '#B5AFCB'}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onChangeView(true)} style={{ marginLeft: 10 }}>
          <Ionicons
            name="grid"
            size={20}
            color={isGrid ? COLORS.primary : '#B5AFCB'}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sortRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 14,
    marginTop: 14,
    alignItems: 'center',
  },
  sortLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DFD8F6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  sortLabel: {
    marginRight: 4,
    fontSize: 12,
    color: '#4E4765',
  },
  viewToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DFD8F6',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
});

export default DownloadsSortRow;
