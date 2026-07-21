import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import AppText from '@/components/ui/AppText';

const FACULTIES = [
  { name: 'ART', color: '#F75B7B' },
  { name: 'SCIENCE', color: '#FFD600' },
  { name: 'SOCIAL SCIENCE', color: '#1AB290' },
  { name: 'ENGINEERING', color: '#F75B7B' },
  { name: 'COMMERCE', color: '#F75B7B' },
  { name: 'LAW', color: '#8180E0' },
  { name: 'EDUCATION', color: '#FFE1AE' },
];

const Index = () => {
  const router = useRouter();

  return (
    <ScreenWrapper bg={COLORS.milky}>
      {/* Header with Back Arrow */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backIcon} onPress={router.back}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <AppText style={styles.headerTitle}>CHOOSE YOUR FACULTY</AppText>
      </View>
      <View style={styles.searchBarWrapper}>
        <TextInput
          style={styles.searchBarInput}
          placeholder="Search Department / Course"
          placeholderTextColor="#938DA4"
        />
        <Ionicons name="search" size={20} color="#938DA4" />
      </View>
      <ScrollView style={styles.facultiesList} contentContainerStyle={{ paddingBottom: 80 }}>
        {FACULTIES.map(faculty => (
          <TouchableOpacity
            key={faculty.name}
            style={[styles.facultyCard, { backgroundColor: faculty.color }]}
            onPress={() => router.push('/material/course')}
          >
            <AppText style={styles.facultyText}>{faculty.name}</AppText>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  backIcon: {
    marginRight: 12,
  },
  headerTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    letterSpacing: 1.2,
  },
  searchBarWrapper: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 30,
    alignItems: 'center',
    paddingHorizontal: 12,
    marginTop: 18,
    marginHorizontal: 14,
    height: 45,
    borderWidth: 2,
    borderColor: '#938DA4',
    elevation: 1,
  },
  searchBarInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: 8,
    color: '#938DA4',
  },
  facultiesList: {
    flex: 1,
    marginTop: 14,
    marginBottom: 16,
  },
  facultyCard: {
    width: '100%',
    paddingVertical: 28,
    alignItems: 'center',
    marginVertical: 6,
  },
  facultyText: {
    fontWeight: 'bold',
    fontSize: 22,
    color: '#222',
    letterSpacing: 1,
  },
});

export default Index;
