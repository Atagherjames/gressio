// components/chat/ChatStories.tsx
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  View,
} from 'react-native';
import AppText from '@/components/ui/AppText';

export type ChatStory = {
  id: string;
  name: string;
  avatar: any;
  isMine?: boolean;
};

type Props = {
  stories: ChatStory[];
};

const ChatStories: React.FC<Props> = ({ stories }) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={stories}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View
              style={[
                styles.avatarWrapper,
                item.isMine && { borderColor: COLORS.primary },
              ]}
            >
              <Image source={item.avatar} style={styles.avatar} />

              {item.isMine && (
                <Ionicons
                  name="add-circle"
                  size={22}
                  color={COLORS.white}
                  style={styles.plusIcon}
                />
              )}
            </View>
            <AppText style={styles.name} numberOfLines={1}>
              {item.name}
            </AppText>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
  },
  item: {
    alignItems: 'center',
    marginRight: 16,
    width: 60,
  },
  avatarWrapper: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
    position: 'relative',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  name: {
    marginTop: 4,
    fontSize: 11,
    color: COLORS.white,
    fontFamily: FONTS.opensan,
  },
  plusIcon: {
    position: 'absolute',
    right: -4,
    bottom: -2,
    zIndex: 10,
  },
});

export default ChatStories;
