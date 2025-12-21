// components/chats/ChatDetailInputBar.tsx
import Attachment from '@/assets/images/icons/attachement.svg';
import Camera from '@/assets/images/icons/camera1.svg';
import Send from '@/assets/images/icons/send.svg';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';

type Props = {
  value: string;
  onChangeText: (t: string) => void;
  onSend: () => void;
    onOpenShare?: () => void;   // new
};

const ChatDetailInputBar: React.FC<Props> = ({ value, onChangeText, onSend, onOpenShare }) => {
  const [recording, setRecording] = useState(false);

  const handleMicPressIn = () => {
    setRecording(true);
    Vibration.vibrate(50);
    // later: start recording
  };

  const handleMicPressOut = () => {
    if (recording) {
      setRecording(false);
      // later: stop/save recording
    }
  };

  return (
    <View style={styles.container}>
      {/* emoji */}
  <TouchableOpacity style={styles.attachButton} onPress={onOpenShare}>
          <Attachment width={18} height={18} />
        </TouchableOpacity>

      {/* input + attachment + send */}
      <View style={styles.inputWrapper}>

        <TextInput
          placeholder="Write your message"
          placeholderTextColor={COLORS.grey}
          value={value}
          onChangeText={onChangeText}
          style={styles.input}
        />

        <TouchableOpacity onPress={onSend} style={styles.sendButton}>
          <Send width={18} height={18} />
        </TouchableOpacity>
      </View>

      {/* camera */}
      <TouchableOpacity style={styles.iconRight}>
        <Camera width={22} height={22} />
      </TouchableOpacity>

      {/* mic (long press) */}
      <TouchableOpacity
        style={styles.iconRight}
        onPressIn={handleMicPressIn}
        onPressOut={handleMicPressOut}
      >
        <Ionicons
          name="mic-outline"
          size={22}
          color={recording ? COLORS.primary : COLORS.grey}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  iconLeft: {
    marginRight: 8,
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: '#F3F4FF',
    borderRadius: 24,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 8 : 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  attachButton: {
    marginRight: 6,
  },
  input: {
    flex: 1,
    fontSize: 13,
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
  sendButton: {
    marginLeft: 6,
  },
  iconRight: {
    marginLeft: 8,
  },
});

export default ChatDetailInputBar;
