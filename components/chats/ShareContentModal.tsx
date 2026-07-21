// components/chats/ShareContentModal.tsx
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import AppText from '@/components/ui/AppText';

type ShareContentModalProps = {
  visible: boolean;
  onClose: () => void;
  onSelect?: (type: string) => void;
};

const OPTIONS = [
  { key: 'camera', label: 'Camera', description: 'Share a photo', icon: 'camera-outline' },
  { key: 'documents', label: 'Documents', description: 'Share your files', icon: 'document-text-outline' },
  { key: 'poll', label: 'Create a poll', description: 'Create a poll for any query', icon: 'stats-chart-outline' },
  { key: 'media', label: 'Media', description: 'Share photos and videos', icon: 'images-outline' },
  { key: 'contact', label: 'Contact', description: 'Share your contacts', icon: 'person-circle-outline' },
  { key: 'location', label: 'Location', description: 'Share your location', icon: 'location-outline' },
];

const ShareContentModal: React.FC<ShareContentModalProps> = ({
  visible,
  onClose,
  onSelect,
}) => {
  const handleSelect = (key: string) => {
    onSelect?.(key);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={18} color="#111827" />
            </TouchableOpacity>
            <AppText style={styles.headerTitle}>Share Content</AppText>
            <View style={{ width: 24 }} />
          </View>

      

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {OPTIONS.map(option => (
              <TouchableOpacity
                key={option.key}
                style={styles.itemRow}
                onPress={() => handleSelect(option.key)}
                activeOpacity={0.7}
              >
                <View style={styles.iconWrapper}>
                  <Ionicons
                    name={option.icon as any}
                    size={20}
                    color={COLORS.primary}
                  />
                </View>
                <View style={styles.textWrapper}>
                  <AppText style={styles.itemLabel}>{option.label}</AppText>
                  <AppText style={styles.itemDescription}>
                    {option.description}
                  </AppText>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
  card: {
    width: '100%',
    maxHeight: '70%', 
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    backgroundColor: '#F9FAFF',
    paddingTop: 16,
    paddingBottom: 30,
    paddingHorizontal: 18,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  closeButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
 
  scrollContent: {
    paddingBottom: 16,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D1FAE5',
    backgroundColor: 'rgba(242, 248, 247, 1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  textWrapper: {
    flex: 1,
  },
  itemLabel: {
    fontSize: 14,
    color: '#111827',
    marginBottom: 2,
  },
  itemDescription: {
    fontSize: 12,
    color: '#6B7280',
  },
});

export default ShareContentModal;
