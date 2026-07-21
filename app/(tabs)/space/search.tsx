// app/chat/search.tsx
import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    TextInput,
    View,
} from 'react-native';
import AppText from '@/components/ui/AppText';

type Person = {
  id: string;
  name: string;
  subtitle: string;
  avatar: any;
};

type Group = {
  id: string;
  name: string;
  participantsLabel: string;
  avatar: any;
};

const PEOPLE: Person[] = [
  {
    id: '1',
    name: 'Adil Adnan',
    subtitle: 'Be your own hero ✨',
    avatar: require('@/assets/images/chat1.png'),
  },
  {
    id: '2',
    name: 'Bristy Haque',
    subtitle: 'Keep working ✍️',
    avatar: require('@/assets/images/chat2.png'),
  },
  {
    id: '3',
    name: 'John Borino',
    subtitle: 'Make yourself proud 😎',
    avatar: require('@/assets/images/chat3.png'),
  },
];

const GROUPS: Group[] = [
  {
    id: 'g1',
    name: 'Team Align-Practise',
    participantsLabel: '4 participants',
    avatar: require('@/assets/images/chat4.png'),
  },
  {
    id: 'g2',
    name: 'Team Align',
    participantsLabel: '8 participants',
    avatar: require('@/assets/images/chat5.png'),
  },
];

const ChatSearchScreen = () => {
  const [query, setQuery] = useState('');

  const filteredPeople = PEOPLE.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()),
  );

  const filteredGroups = GROUPS.filter(g =>
    g.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <View style={styles.container}>
        {/* Search bar */}
        <View style={styles.searchWrapper}>
          <Ionicons
            name="search"
            size={18}
            color={COLORS.grey}
            style={styles.searchIcon}
          />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="People"
            placeholderTextColor={COLORS.grey}
            style={styles.searchInput}
          />
          {query.length > 0 && (
            <Ionicons
              name="close"
              size={18}
              color={COLORS.grey}
              style={styles.clearIcon}
              onPress={() => setQuery('')}
            />
          )}
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* People */}
          {filteredPeople.length > 0 && (
            <>
              <AppText style={styles.sectionTitle}>People</AppText>
              {filteredPeople.map(person => (
                <View key={person.id} style={styles.row}>
                  <Image source={person.avatar} style={styles.avatar} />
                  <View>
                    <AppText style={styles.name}>{person.name}</AppText>
                    <AppText style={styles.subtitle}>{person.subtitle}</AppText>
                  </View>
                </View>
              ))}
            </>
          )}

          {/* Group Chat */}
          {filteredGroups.length > 0 && (
            <>
              <AppText style={[styles.sectionTitle, { marginTop: 16 }]}>
                Group Chat
              </AppText>
              {filteredGroups.map(group => (
                <View key={group.id} style={styles.row}>
                  <Image source={group.avatar} style={styles.avatar} />
                  <View>
                    <AppText style={styles.name}>{group.name}</AppText>
                    <AppText style={styles.subtitle}>
                      {group.participantsLabel}
                    </AppText>
                  </View>
                </View>
              ))}
            </>
          )}
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

export default ChatSearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: 12,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  clearIcon: {
    marginLeft: 8,
  },
  searchInput: {
    flex: 1,
    fontFamily: FONTS.opensan,
    fontSize: 14,
    color: COLORS.primary,
  },
  listContent: {
    paddingTop: 20,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontFamily: FONTS.opensan,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  name: {
    fontFamily: FONTS.opensan,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  subtitle: {
    fontFamily: FONTS.opensan,
    fontSize: 12,
    color: COLORS.grey,
    marginTop: 2,
  },
});
