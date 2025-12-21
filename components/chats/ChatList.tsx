// components/chat/ChatList.tsx
import React from 'react';
import { FlatList } from 'react-native';
import ChatItem, { ChatPreview } from './ChatItem';

type Props = {
  data: ChatPreview[];
  onOpenChat: (id: string) => void;
};

const ChatList: React.FC<Props> = ({ data, onOpenChat }) => {
  return (
    <FlatList
      data={data}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <ChatItem item={item} />
      )}
      ItemSeparatorComponent={() => (
        <></>
      )}
      scrollEnabled={false}
    />
  );
};

export default ChatList;
