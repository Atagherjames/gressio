// app/space/[id].tsx
import EditableChecklist from '@/components/notes/EditableChecklist';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useNote, useUpdateNote } from '@/hooks/useSpace';
import { useFileUpload } from '@/hooks/useFileUpload';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

const PRESET_CATEGORIES = [
  'General',
  'Monthly Buy List',
  'Goals',
  'Guide',
  'Routine'
];

const NoteDetail = () => {
  const { id } = useLocalSearchParams();
  const noteId = Array.isArray(id) ? id[0] : id;

  const { data: note, isLoading } = useNote(noteId);
  const { mutate: updateNote, isPending } = useUpdateNote();

  const [title, setTitle] = useState('');
  const [isChecklist, setIsChecklist] = useState(false);
  const [textBody, setTextBody] = useState('');
  const [checklist, setChecklist] = useState<{ text: string; checked: boolean }[]>([]);
  const [tags, setTags] = useState('');
  const [showTitleModal, setShowTitleModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [coverImage, setCoverImage] = useState('');
  const [isImageModalVisible, setIsImageModalVisible] = useState(false);

  const { pickImage, uploadFile, isUploading } = useFileUpload({
    folderPath: 'NOTES',
    showSuccessToast: true,
  });

  const handlePickImage = async () => {
    const file = await pickImage([16, 9], false);
    if (!file) return;
    const url = await uploadFile(file.fileUri, file.fileName, file.fileExt, file.mimeType);
    if (url) {
      setCoverImage(url);
    }
  };

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setTags((note.tags || []).join(', '));
      setCoverImage(note.coverImage || '');

      let parsedChecklist: { text: string; checked: boolean }[] = [];
      let isJsonChecklist = false;
      let parsedTextBody = '';

      const parseItem = (p: any) => typeof p === 'string' ? { text: p, checked: false } : { text: p.text || '', checked: !!p.checked };

      if (typeof note.content === 'object' && note.content !== null) {
        if (note.content.isChecklist && Array.isArray(note.content.checklist)) {
          parsedChecklist = note.content.checklist.map(parseItem);
          isJsonChecklist = true;
        } else {
          parsedTextBody = note.content.textBody || '';
        }
      } else if (typeof note.content === 'string') {
        try {
          const parsed = JSON.parse(note.content);
          if (Array.isArray(parsed)) {
            parsedChecklist = parsed.map(parseItem);
            isJsonChecklist = true;
          } else if (parsed && typeof parsed === 'object') {
            if (parsed.isChecklist && Array.isArray(parsed.checklist)) {
              parsedChecklist = parsed.checklist.map(parseItem);
              isJsonChecklist = true;
            } else {
              parsedTextBody = parsed.textBody || '';
            }
          }
        } catch (e) {
          parsedTextBody = note.content;
        }
      }

      if (isJsonChecklist && parsedChecklist.length > 0) {
        setIsChecklist(true);
        setChecklist(parsedChecklist);
      } else {
        setIsChecklist(false);
        setTextBody(parsedTextBody);
      }
    }
  }, [note]);

  const handleSave = () => {
    if (!title.trim()) return;

    const contentToSave = {
      isChecklist,
      textBody: isChecklist ? '' : textBody,
      checklist: isChecklist ? checklist.filter(item => item.text.trim() !== '') : [],
    };

    const payload = {
      title: title.trim(),
      type: title.trim(),
      content: contentToSave,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      coverImage: coverImage,
    };

    updateNote({ id: noteId, payload }, {
      onSuccess: () => setIsEditing(false)
    });
  };

  if (isLoading) {
    return (
      <ScreenWrapper bg={COLORS.milky}>
        <Spinner visible={true} color={COLORS.purpleDark} />
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* Top Header */}
        <AppHeader
          backgroundColor={COLORS.milky}
          left={
            <TouchableOpacity style={styles.backRow} onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={20} color={COLORS.primary} />
              <AppText style={styles.backText}>Back</AppText>
            </TouchableOpacity>
          }
        />

        {/* Meta Bar */}
        <View style={styles.metaBar}>
          <View style={{ flex: 1, paddingRight: 10 }}>
            <AppText style={styles.lastEditedText} numberOfLines={1}>Last edited on {new Date(note?.updatedAt || Date.now()).toLocaleDateString()}</AppText>
          </View>
          {isEditing ? (
            <TouchableOpacity
              style={[styles.saveButton, isPending && { opacity: 0.5 }]}
              onPress={handleSave}
              disabled={isPending}
            >
              <AppText style={styles.saveText}>Save</AppText>
            </TouchableOpacity>
          ) : (
            <View style={styles.metaIconsRow}>
              {/* <Ionicons name="search-outline" size={20} color={COLORS.textDarkAlt} style={styles.metaIcon} />
              <Ionicons name="bookmark-outline" size={20} color={COLORS.textDarkAlt} style={styles.metaIcon} />
              <TouchableOpacity style={styles.moreButton}>
                <Ionicons name="ellipsis-horizontal" size={18} color={COLORS.white} />
              </TouchableOpacity> */}
            </View>
          )}
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Spinner visible={isPending || isUploading} color={COLORS.purpleDark} />

          {/* Title Row */}
          <View style={styles.titleRow}>
            <Ionicons name="bulb-outline" size={22} color={COLORS.yellow} style={styles.titleIcon} />
            {isEditing ? (
              <TouchableOpacity
                style={[styles.titleEdit, { justifyContent: 'center' }]}
                onPress={() => setShowTitleModal(true)}
              >
                <AppText style={{ color: title ? COLORS.textDarkAlt : COLORS.grey }}>
                  {title || 'Select Category'}
                </AppText>
              </TouchableOpacity>
            ) : (
              <AppText style={styles.title}>{title}</AppText>
            )}
          </View>

          {/* Cover Image */}
          {coverImage ? (
            <View style={styles.imageCard}>
              <TouchableOpacity activeOpacity={0.9} onPress={() => !isEditing && setIsImageModalVisible(true)}>
                <Image source={{ uri: coverImage }} style={styles.image} resizeMode="cover" />
              </TouchableOpacity>
              {!isEditing && (
                <TouchableOpacity style={styles.fabWrapper} onPress={() => setIsEditing(true)} activeOpacity={0.8}>
                  <View style={styles.fabCircle}>
                    <Ionicons name="pencil" size={24} color={COLORS.purpleDark} />
                  </View>
                </TouchableOpacity>
              )}
              {isEditing && (
                <TouchableOpacity style={styles.changeImageOverlay} onPress={handlePickImage} activeOpacity={0.8}>
                  <View style={styles.fabCircle}>
                    <Ionicons name="camera" size={24} color={COLORS.purpleDark} />
                  </View>
                </TouchableOpacity>
              )}
            </View>
          ) : (
            isEditing && (
              <TouchableOpacity style={styles.addImageBtn} onPress={handlePickImage}>
                <Ionicons name="image-outline" size={24} color={COLORS.primary} />
                <AppText style={styles.addImageText}>Add Cover Image</AppText>
              </TouchableOpacity>
            )
          )}

          {/* Content Body */}
          {isEditing && !isChecklist ? (
            <TextInput
              style={styles.bodyEdit}
              value={textBody}
              onChangeText={setTextBody}
              multiline
              textAlignVertical="top"
            />
          ) : !isEditing && !isChecklist ? (
            <AppText style={styles.bodyText}>{textBody}</AppText>
          ) : null}

          {/* Checklist */}
          {isChecklist && (
            <EditableChecklist
              checklist={checklist}
              setChecklist={setChecklist}
              isEditing={isEditing}
            />
          )}

          {/* Tags */}
          <View style={styles.tagsContainer}>
            {isEditing ? (
              <TextInput
                style={styles.tagsEdit}
                value={tags}
                onChangeText={setTags}
                placeholder="Comma separated tags"
              />
            ) : tags ? (
              <View style={styles.tagsRow}>
                {tags.split(',').map((tag, i) => tag.trim() ? (
                  <View key={i} style={[styles.tag, styles.tagPrimary]}>
                    <AppText style={[styles.tagText, styles.tagPrimaryText]}>{tag.trim()}</AppText>
                  </View>
                ) : null)}
              </View>
            ) : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Global FAB for editing if there is no cover image */}
      {!coverImage && !isEditing && (
        <TouchableOpacity style={styles.globalFab} onPress={() => setIsEditing(true)} activeOpacity={0.8}>
          <View style={styles.fabCircle}>
            <Ionicons name="pencil" size={24} color={COLORS.purpleDark} />
          </View>
        </TouchableOpacity>
      )}

      <Modal
        visible={showTitleModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowTitleModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowTitleModal(false)}
        >
          <View style={styles.modalContent}>
            <AppText style={styles.modalTitle}>Select Category</AppText>
            {PRESET_CATEGORIES.map(cat => (
              <TouchableOpacity
                key={cat}
                style={styles.modalOption}
                onPress={() => {
                  setTitle(cat);
                  setShowTitleModal(false);
                }}
              >
                <AppText style={styles.modalOptionText}>{cat}</AppText>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => setShowTitleModal(false)}
            >
              <AppText style={styles.modalCloseBtnText}>Cancel</AppText>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal
        visible={isImageModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsImageModalVisible(false)}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.9)', justifyContent: 'center', alignItems: 'center' }}>
          <TouchableOpacity 
            style={{ position: 'absolute', top: 50, right: 20, zIndex: 10 }} 
            onPress={() => setIsImageModalVisible(false)}
          >
            <Ionicons name="close" size={32} color={COLORS.white} />
          </TouchableOpacity>
          <Image 
            source={{ uri: coverImage }} 
            style={{ width: '100%', height: '80%' }} 
            resizeMode="contain" 
          />
        </View>
      </Modal>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  backRow: { flexDirection: 'row', alignItems: 'center' },
  backText: { marginLeft: 4, fontSize: 14, fontWeight: '800', color: COLORS.primary, fontFamily: FONTS.opensan },
  saveButton: { backgroundColor: COLORS.purpleDark, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  saveText: { color: COLORS.white, fontWeight: '700', fontSize: 14, fontFamily: FONTS.opensan },
  metaBar: { backgroundColor: COLORS.white, paddingHorizontal: 16, marginTop: 54, paddingTop: 14, paddingBottom: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  lastEditedText: { fontSize: 11, color: COLORS.greyDark, fontFamily: FONTS.opensan, marginBottom: 6 },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 20 },
  titleIcon: { marginRight: 8, marginTop: 3 },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.textDarkAlt, fontFamily: FONTS.opensan, lineHeight: 28, flex: 1 },
  titleEdit: { fontSize: 22, fontWeight: '700', color: COLORS.textDarkAlt, fontFamily: FONTS.opensan, lineHeight: 28, flex: 1, backgroundColor: COLORS.greyBg, borderRadius: 8, padding: 8 },
  
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: COLORS.white, width: '80%', borderRadius: 12, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDarkAlt, marginBottom: 16, textAlign: 'center', fontFamily: FONTS.opensan },
  modalOption: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: COLORS.greyBg },
  modalOptionText: { fontSize: 16, color: COLORS.textBody, textAlign: 'center', fontFamily: FONTS.opensan },
  modalCloseBtn: { marginTop: 16, paddingVertical: 12 },
  modalCloseBtnText: { color: COLORS.redCancel, textAlign: 'center', fontWeight: '600', fontSize: 16, fontFamily: FONTS.opensan },

  metaIconsRow: { flexDirection: 'row', alignItems: 'center' },
  metaIcon: { marginLeft: 12, alignSelf: 'center' },
  moreButton: { marginLeft: 12, paddingHorizontal: 14, paddingVertical: 8, backgroundColor: COLORS.blueSolid, justifyContent: 'center', alignItems: 'center', borderRadius: 6 },
  scroll: { backgroundColor: COLORS.milky },
  scrollContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 40 },
  imageCard: { borderRadius: 12, overflow: 'hidden', backgroundColor: COLORS.greyBg, marginBottom: 16 },
  image: { width: '100%', aspectRatio: 16/9 },
  fabWrapper: { position: 'absolute', bottom: -1, right: -1, padding: 12 },
  globalFab: { position: 'absolute', bottom: 30, right: 20, zIndex: 10 },
  fabCircle: { width: 50, height: 50, borderRadius: 25, backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 6, elevation: 6 },
  bodyText: { fontSize: 15, lineHeight: 24, color: COLORS.textBody, fontFamily: FONTS.opensan, marginBottom: 12 },
  bodyEdit: { fontSize: 15, lineHeight: 24, color: COLORS.textDarkAlt, fontFamily: FONTS.opensan, marginBottom: 12, backgroundColor: COLORS.inputBg, borderRadius: 8, padding: 12, minHeight: 150 },
  tagsContainer: { marginTop: 20 },
  tagsEdit: { backgroundColor: COLORS.greyBg, borderRadius: 8, padding: 12, fontSize: 14, fontFamily: FONTS.opensan },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  tag: { borderRadius: 999, paddingHorizontal: 14, paddingVertical: 6, marginRight: 10, marginBottom: 10 },
  tagText: { fontSize: 11, fontFamily: FONTS.opensan },
  tagPrimary: { backgroundColor: COLORS.tagBg },
  tagPrimaryText: { color: COLORS.tagText, fontWeight: '600' },
  changeImageOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.3)', alignItems: 'center', justifyContent: 'center' },
  addImageBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.white, borderRadius: 12, paddingVertical: 16, marginBottom: 16, borderStyle: 'dashed', borderWidth: 1, borderColor: '#D1D5DB' },
  addImageText: { marginLeft: 8, fontSize: 14, fontFamily: FONTS.opensan, color: COLORS.primary, fontWeight: '600' },
});

export default NoteDetail;
