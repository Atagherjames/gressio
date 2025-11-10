import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';


const Index = () => {
  const navigation = useNavigation();

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
  
        
      </View>
      <Text style={styles.screenTitle}>Opportunity</Text>
      {/* Main chat content goes here */}
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>This is the Opportunity screen.</Text>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 6,
    backgroundColor: 'transparent',
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: 18,
    marginTop: 5,
    marginBottom: 12,
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 16,
    color: COLORS.grey,
    marginTop: 20,
    fontWeight: '500',
  },
});

export default Index;
