import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { CustomInputProps } from '@/types/screen';
import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';


export default function CustomInput({
  placeholder,
  value,
  onChangeText,
  icon,
  secureTextEntry,
  onIconPress,
  keyboardType,
  style,
  maxLength,
  multiline,
  editable,
  error,
  onBlur,
  autoCapitalize,
  autoCorrect,
  InputComponent = TextInput,
}: CustomInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <InputComponent
          placeholder={placeholder}
          placeholderTextColor={COLORS.grey}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
            if (onBlur) onBlur();
          }}
          style={[styles.input, isFocused && styles.inputFocused, error ? styles.inputError : null, style]}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          maxLength={maxLength}
          multiline={multiline}
          editable={editable}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
        />
        {icon && (
          <TouchableOpacity onPress={onIconPress} style={styles.iconContainer}>
            {icon}
          </TouchableOpacity>
        )}
      </View>
      {error ? <AppText style={styles.errorText}>{error}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 16,
  },
  inputWrapper: {
    position: 'relative',
    width: '100%',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 7,
    paddingTop: 10,
    paddingRight: 44,
    paddingBottom: 10,
    paddingLeft: 15,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    fontSize: 15,
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
  inputFocused: {
    // Optionally add a subtle border or different shadow on focus
  },
  inputError: {
    borderWidth: 1,
    borderColor: COLORS.red,
  },
  errorText: {
    color: COLORS.red,
    fontSize: 12,
    fontFamily: FONTS.opensan,
    marginTop: 4,
    marginLeft: 4,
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
