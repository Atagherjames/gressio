import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import Checkbox from 'expo-checkbox';
import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

export interface ChecklistItem {
  text: string;
  checked: boolean;
}

interface EditableChecklistProps {
  checklist: ChecklistItem[];
  setChecklist: React.Dispatch<React.SetStateAction<ChecklistItem[]>>;
  isEditing: boolean;
}

const EditableChecklist: React.FC<EditableChecklistProps> = ({ checklist, setChecklist, isEditing }) => {
  const addChecklistItem = () => {
    setChecklist([...checklist, { text: '', checked: false }]);
  };

  const updateChecklistItem = (index: number, text: string) => {
    const newList = [...checklist];
    newList[index].text = text;
    setChecklist(newList);
  };

  const toggleChecklistItem = (index: number) => {
    const newList = [...checklist];
    newList[index].checked = !newList[index].checked;
    setChecklist(newList);
  };

  const removeChecklistItem = (index: number) => {
    const newList = [...checklist];
    newList.splice(index, 1);
    setChecklist(newList);
  };

  return (
    <View style={styles.checklistContainer}>
      {checklist.map((item, index) => (
        <View key={index} style={styles.checklistItemRow}>
          <Checkbox
            style={styles.checkbox}
            value={item.checked}
            onValueChange={() => toggleChecklistItem(index)}
            color={item.checked ? COLORS.purpleDark : COLORS.greyBorder}
            disabled={!isEditing && item.checked} // Typically you can still check them when reading, but here we can just leave it enabled
          />
          {isEditing ? (
            <TextInput
              style={styles.checklistItemInput}
              placeholder="List item..."
              placeholderTextColor={COLORS.grey}
              value={item.text}
              onChangeText={(t) => updateChecklistItem(index, t)}
            />
          ) : (
            <AppText style={[styles.checkText, item.checked && { textDecorationLine: 'line-through', color: COLORS.grey }]}>
              {item.text}
            </AppText>
          )}

          {isEditing && (
            <TouchableOpacity onPress={() => removeChecklistItem(index)}>
              <Ionicons name="close-circle" size={20} color={COLORS.redCancel} />
            </TouchableOpacity>
          )}
        </View>
      ))}
      {isEditing && (
        <TouchableOpacity style={styles.addListItemBtn} onPress={addChecklistItem}>
          <Ionicons name="add" size={20} color={COLORS.purpleDark} />
          <AppText style={styles.addListItemText}>Add Item</AppText>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  checklistContainer: { marginBottom: 20 },
  checklistItemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  checkbox: { width: 20, height: 20, borderRadius: 4, borderWidth: 1, borderColor: COLORS.greyBorder, marginRight: 12 },
  checkText: { flex: 1, fontSize: 15, color: COLORS.textDarkAlt, fontFamily: FONTS.opensan },
  checklistItemInput: { flex: 1, fontSize: 15, color: COLORS.textDarkAlt, fontFamily: FONTS.opensan, paddingVertical: 4, backgroundColor: COLORS.greyBg, borderRadius: 4, paddingHorizontal: 8 },
  addListItemBtn: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  addListItemText: { color: COLORS.purpleDark, fontWeight: '600', fontSize: 14, marginLeft: 4, fontFamily: FONTS.opensan },
});

export default EditableChecklist;
