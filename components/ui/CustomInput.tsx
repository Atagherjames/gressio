import { CustomInputProps } from '@/.expo/types/screen';
import COLORS from '@/constants/colors';
import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';


export default function CustomInput({
  placeholder,
  value,
  onChangeText,
  icon,
  secureTextEntry,
  onIconPress,
}: CustomInputProps) {
  return (
    <View style={styles.inputWrapper}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={COLORS.grey}
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        secureTextEntry={secureTextEntry}
      />
      {icon && (
        <TouchableOpacity onPress={onIconPress} style={styles.iconContainer}>
          {icon}
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  inputWrapper: {
    width: '100%',
    marginBottom: 16,
    position: 'relative',
  },
  input: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.grey,
    paddingLeft: 14,
    paddingRight: 44,
    paddingVertical: 14,
    fontSize: 15,
    color: COLORS.primary,
  },
  iconContainer: {
    position: 'absolute',
    right: 12,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    height: '100%',
  },
});
