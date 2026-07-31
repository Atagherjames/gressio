import React, { useState } from 'react';
import { View, TouchableOpacity, Modal, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { DropdownSelectorProps } from '@/types/ui';



export default function DropdownSelector({
  label,
  placeholder,
  data,
  value,
  onSelect,
  title,
}: DropdownSelectorProps) {
  const [isModalVisible, setIsModalVisible] = useState(false);

  return (
    <>
      <View style={styles.selectorWrapper}>
        <AppText style={styles.selectorLabel}>{label}</AppText>
        <TouchableOpacity
          style={styles.selectorBtn}
          activeOpacity={0.8}
          onPress={() => setIsModalVisible(true)}
        >
          <AppText style={[styles.selectorText, !value && { color: '#9CA3AF' }]}>
            {value || placeholder}
          </AppText>
          <Ionicons name="chevron-forward" size={16} color={COLORS.black} />
        </TouchableOpacity>
      </View>

      <Modal visible={isModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <AppText style={styles.modalTitle}>{title || `Select ${label}`}</AppText>
              <TouchableOpacity
                onPress={() => setIsModalVisible(false)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="close" size={24} color={COLORS.black} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={data}
              keyExtractor={(item, index) => `${item}-${index}`}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    onSelect(item);
                    setIsModalVisible(false);
                  }}
                >
                  <AppText style={[styles.modalItemText, value === item && styles.modalItemTextActive]}>
                    {item}
                  </AppText>
                  {value === item && <Ionicons name="checkmark" size={20} color={COLORS.blue} />}
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  selectorWrapper: {
    marginBottom: 16,
  },
  selectorLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    marginBottom: 10,
    marginTop: 6,
  },
  selectorBtn: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  selectorText: {
    fontSize: 12,
    color: COLORS.black,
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
    height: '70%',
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
  },
  modalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modalItemText: {
    fontSize: 14,
    color: COLORS.black,
    fontFamily: FONTS.opensan,
  },
  modalItemTextActive: {
    color: COLORS.blue,
    fontWeight: '700',
  },
});
