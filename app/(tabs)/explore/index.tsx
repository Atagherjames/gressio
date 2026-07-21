import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '@/components/ui/AppText';
import Prosetting from "../../../assets/images/icons/prosetting.svg";

// Define the explore items with literal types using "as const"
const exploreItems = [
  { label: 'Profile', icon: 'person-outline', route: '/explore/profile' },
  { label: 'Chat', icon: 'chatbubble-outline', route: '/space/chats' },
  { label: 'Notification', icon: 'notifications-outline', route: '/explore/notification' },
  { label: 'Sleep Screen', icon: 'bed-outline', route: '/explore/sleep' },
  { label: 'Opportunity', icon: 'briefcase-outline', route: '/explore/opportunity' },
  { label: 'Task / Note', icon: 'document-text-outline', route: '/space/notes' },
] as const;

type ExploreItem = typeof exploreItems[number];

const Index = () => {
  const router = useRouter();
  const navigation = useNavigation()

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
        <TouchableOpacity>
          <Prosetting height={30} width={30} />
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {exploreItems.map((item: ExploreItem) => (
          <TouchableOpacity
            key={item.label}
            style={styles.card}
            onPress={() => router.push(item.route)}
          >
            <Ionicons name={item.icon as any} size={28} color="#fff" style={{ marginBottom: 8 }} />
            <AppText style={styles.cardLabel}>{item.label}</AppText>
          </TouchableOpacity>
        ))}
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 18,
    gap: 12,
  },
  card: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    width: '30%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    elevation: 2,
  },
  cardLabel: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 6,
  },
});

export default Index;
