import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from '@/components/ui/AppText';
import { FONTS } from '@/constants/font';

const EmptyNotesState = () => {
  return (
    <View style={styles.emptyStateContainer}>
      <Ionicons name="documents-outline" size={64} color="#C4C4C4" />
      <AppText style={styles.emptyStateTitle}>Welcome to Notes!</AppText>
      <AppText style={styles.emptyStateSubtitle}>
        You haven't created any notes yet. Tap the + button to create your first note category.
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
    paddingHorizontal: 20,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#312E3F',
    marginTop: 16,
    marginBottom: 8,
    fontFamily: FONTS.opensan,
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    fontFamily: FONTS.opensan,
  },
});

export default EmptyNotesState;
