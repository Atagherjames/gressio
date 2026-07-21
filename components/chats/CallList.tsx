// components/chats/CallList.tsx
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import AppText from '@/components/ui/AppText';
import CallItem, { CallPreview } from './CallItem';

type Props = {
  data: CallPreview[];
  onOpenCall: (id: string) => void;
};

const CallList: React.FC<Props> = ({ data }) => {
  return (
    <View>
      <AppText style={styles.sectionTitle}>Recent</AppText>
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <CallItem item={item} />}
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 13,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 6,
  },
});

export default CallList;
