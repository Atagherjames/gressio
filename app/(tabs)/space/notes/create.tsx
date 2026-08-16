// app/space/notes/create.tsx
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import UploadFileModal from '@/components/ui/UploadFileModal';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useCreateNote } from '@/hooks/useSpace';
import { Ionicons } from '@expo/vector-icons';
import Checkbox from 'expo-checkbox';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';
import EditableChecklist from '@/components/notes/EditableChecklist';

const PRESET_CATEGORIES = [
  'General',
  'Monthly Buy List',
  'Goals',
  'Guide',
  'Routine'
];

const CreateNote = () => {
  const { category } = useLocalSearchParams();
  const initialCategory = Array.isArray(category) ? category[0] : category;

  const [title, setTitle] = useState('');
  const [noteCategory, setNoteCategory] = useState(initialCategory ? decodeURIComponent(initialCategory) : '');
  const [isChecklist, setIsChecklist] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [textBody, setTextBody] = useState('');
  const [checklist, setChecklist] = useState<{ text: string; checked: boolean }[]>([{ text: '', checked: false }]);
  const [tags, setTags] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);

  const { mutate: createNote, isPending } = useCreateNote();

  const handleSave = () => {
    if (!title.trim() || !noteCategory.trim()) return;
    const contentToSave = {
      isChecklist,
      textBody: isChecklist ? '' : textBody,
      checklist: isChecklist ? checklist.filter(item => item.text.trim() !== '') : [],
    };

    const payload: any = {
      title: title.trim(),
      type: noteCategory.trim(),
      content: contentToSave,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
    };

    if (coverImage.trim()) {
      payload.coverImage = coverImage.trim();
    }

    createNote(payload, {
      onSuccess: () => {
        router.back();
      },
    });
  };

  const removeChecklistItem = (index: number) => {
    const newList = [...checklist];
    newList.splice(index, 1);
    setChecklist(newList);
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        title="New Notes"
        backgroundColor={COLORS.white}
        titleColor={COLORS.textDarkAlt}
        rightContainerStyle={{ width: 80 }}
        right={
          <TouchableOpacity
            style={[styles.saveButton, (!title.trim() || !noteCategory.trim()) && { opacity: 0.5 }]}
            onPress={handleSave}
            disabled={!title.trim() || !noteCategory.trim() || isPending}
          >
            <AppText style={styles.saveText}>Save</AppText>
          </TouchableOpacity>
        }
      />

      <KeyboardAwareScrollView
        bottomOffset={20}
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { flexGrow: 1 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Spinner visible={isPending} color={COLORS.primary} />

        {/* Title Input */}
        <TextInput
          style={styles.titleInput}
          placeholder="Note Title"
          placeholderTextColor={COLORS.grey}
          value={title}
          onChangeText={setTitle}
          multiline
        />

        {/* Category Input */}
        <View style={styles.inputGroup}>
          <AppText style={styles.inputLabel}>Category</AppText>
          <TouchableOpacity
            style={[styles.textInput, { justifyContent: 'center' }]}
            onPress={() => setShowCategoryModal(true)}
          >
            <AppText style={{ color: noteCategory ? COLORS.textDarkAlt : COLORS.grey }}>
              {noteCategory || 'Select Category'}
            </AppText>
          </TouchableOpacity>
        </View>

        {/* Type Toggle */}
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleBtn, !isChecklist && styles.toggleBtnActive]}
            onPress={() => setIsChecklist(false)}
          >
            <AppText style={[styles.toggleText, !isChecklist && styles.toggleTextActive]}>Text</AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, isChecklist && styles.toggleBtnActive]}
            onPress={() => setIsChecklist(true)}
          >
            <AppText style={[styles.toggleText, isChecklist && styles.toggleTextActive]}>Checklist</AppText>
          </TouchableOpacity>
        </View>

        {/* Body Input */}
        {!isChecklist ? (
          <TextInput
            style={styles.bodyInput}
            placeholder="Start typing your note here..."
            placeholderTextColor={COLORS.grey}
            value={textBody}
            onChangeText={setTextBody}
            multiline
            textAlignVertical="top"
          />
        ) : (
          <EditableChecklist
            checklist={checklist}
            setChecklist={setChecklist}
            isEditing={true}
          />
        )}

        {/* Cover Image Preview & Attach Button */}
        {coverImage ? (
          <View style={styles.imagePreviewContainer}>
            <Image source={{ uri: coverImage }} style={styles.imagePreview} />
            <TouchableOpacity style={styles.removeImageBtn} onPress={() => setCoverImage('')}>
              <Ionicons name="close-circle" size={24} color={COLORS.redCancel} />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.attachBtn} onPress={() => setShowUploadModal(true)}>
            <Ionicons name="image-outline" size={20} color={COLORS.purpleDark} />
            <AppText style={styles.attachBtnText}>Attach Cover Image</AppText>
          </TouchableOpacity>
        )}

        {/* Tags Input */}
        <View style={styles.inputGroup}>
          <AppText style={styles.inputLabel}>Tags (comma separated)</AppText>
          <TextInput
            style={styles.textInput}
            placeholder="Important, High Priority"
            placeholderTextColor={COLORS.grey}
            value={tags}
            onChangeText={setTags}
          />
        </View>

      </KeyboardAwareScrollView>

      <UploadFileModal
        isVisible={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUploadSuccess={(url) => {
          setCoverImage(url);
          setShowUploadModal(false);
        }}
        folderPath="notes"
        pickerType="image"
      />

      <Modal
        visible={showCategoryModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCategoryModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowCategoryModal(false)}
        >
          <View style={styles.modalContent}>
            <AppText style={styles.modalTitle}>Select Category</AppText>
            {PRESET_CATEGORIES.map(cat => (
              <TouchableOpacity
                key={cat}
                style={styles.modalOption}
                onPress={() => {
                  setNoteCategory(cat);
                  setShowCategoryModal(false);
                }}
              >
                <AppText style={styles.modalOptionText}>{cat}</AppText>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => setShowCategoryModal(false)}
            >
              <AppText style={styles.modalCloseBtnText}>Cancel</AppText>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  backRow: { flexDirection: 'row', alignItems: 'center' },
  saveButton: { backgroundColor: COLORS.purpleDark, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  saveText: { color: COLORS.white, fontWeight: '700', fontSize: 14, fontFamily: FONTS.opensan },
  scroll: { backgroundColor: COLORS.white },
  scrollContent: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 40 },
  titleInput: { fontSize: 28, fontWeight: '700', color: COLORS.textDarkAlt, fontFamily: FONTS.opensan, marginBottom: 24, marginTop: 10 },
  inputGroup: { marginBottom: 20 },
  inputLabel: { fontSize: 13, fontWeight: '600', color: COLORS.textBody, marginBottom: 8, fontFamily: FONTS.opensan },
  textInput: { backgroundColor: COLORS.greyBg, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: COLORS.textDarkAlt, fontFamily: FONTS.opensan },
  toggleRow: { flexDirection: 'row', backgroundColor: COLORS.greyBg, borderRadius: 8, padding: 4, marginBottom: 20 },
  toggleBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 6 },
  toggleBtnActive: { backgroundColor: COLORS.white, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
  toggleText: { fontSize: 13, fontWeight: '600', color: COLORS.greyDark, fontFamily: FONTS.opensan },
  toggleTextActive: { color: COLORS.textDarkAlt },
  bodyInput: { backgroundColor: COLORS.inputBg, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 16, fontSize: 15, color: COLORS.textDarkAlt, fontFamily: FONTS.opensan, minHeight: 200, marginBottom: 20 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: COLORS.white, width: '80%', borderRadius: 12, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDarkAlt, marginBottom: 16, textAlign: 'center', fontFamily: FONTS.opensan },
  modalOption: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: COLORS.greyBg },
  modalOptionText: { fontSize: 16, color: COLORS.textBody, textAlign: 'center', fontFamily: FONTS.opensan },
  modalCloseBtn: { marginTop: 16, paddingVertical: 12 },
  modalCloseBtnText: { color: COLORS.redCancel, textAlign: 'center', fontWeight: '600', fontSize: 16, fontFamily: FONTS.opensan },
  attachBtn: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, backgroundColor: COLORS.greyBg, padding: 12, borderRadius: 8, justifyContent: 'center', borderStyle: 'dashed', borderWidth: 1, borderColor: COLORS.greyBorder },
  attachBtnText: { marginLeft: 8, color: COLORS.purpleDark, fontWeight: '600', fontFamily: FONTS.opensan },
  imagePreviewContainer: { marginBottom: 20, position: 'relative' },
  imagePreview: { width: '100%', height: 150, borderRadius: 8 },
  removeImageBtn: { position: 'absolute', top: -10, right: -10, backgroundColor: COLORS.white, borderRadius: 12 },
});

export default CreateNote;
