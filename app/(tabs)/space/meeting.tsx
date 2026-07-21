// app/calls/meeting.tsx
import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    ImageBackground,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import AppText from '@/components/ui/AppText';

const BACKGROUND = require('@/assets/images/meeting.png');

type Message = {
  id: string;
  name: string;
  text: string;
  avatar: any;
};

const MESSAGES: Message[] = [
  {
    id: '1',
    name: 'Dean Ro...',
    text: 'Sounds reasonable',
    avatar: require('@/assets/images/chat1.png'),
  },
  {
    id: '2',
    name: 'Annet Ellison',
    text: 'What about our profit?',
    avatar: require('@/assets/images/chat2.png'),
  },
  {
    id: '3',
    name: 'John Borino',
    text: 'What led you to this thought?',
    avatar: require('@/assets/images/chat3.png'),
  },
];

const PARTICIPANTS = [
  require('@/assets/images/chat1.png'),
  require('@/assets/images/chat2.png'),
  require('@/assets/images/chat3.png'),
  require('@/assets/images/chat4.png'),
];

const CONTROL_SIZE = 50;
const PARTICIPANT_SIZE = 52;

const NAME_COLOR = 'rgba(188, 194, 204, 1)';
const TEXT_COLOR = 'rgba(255, 255, 255, 1)';
const BACK_ICON_COLOR = 'rgba(0, 14, 8, 1)';

const MeetingScreen = () => {
  const router = useRouter();

  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const [mutedParticipants, setMutedParticipants] = useState<boolean[]>(
    PARTICIPANTS.map(() => false),
  );

  const toggleMic = () => setIsMicMuted(prev => !prev);
  const toggleSpeaker = () => setIsSpeakerOn(prev => !prev);
  const toggleVideo = () => setIsVideoOn(prev => !prev);
  const toggleChat = () => setIsChatOpen(prev => !prev);

  const toggleParticipantMic = (index: number) => {
    setMutedParticipants(prev => {
      const copy = [...prev];
      copy[index] = !copy[index];
      return copy;
    });
  };

  const handleGoBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/'); // fallback if no history
  };

  return (
    <ScreenWrapper bg="#FFFFFF">
      {/* Curved image section (includes icons) */}
      <View style={styles.imageSection}>
        <ImageBackground source={BACKGROUND} style={styles.bg}>
          <View style={styles.overlay} />

          <View style={styles.content}>
            {/* Header: only back arrow */}
            <View style={styles.topBar}>
              <TouchableOpacity onPress={handleGoBack}>
                <Ionicons name="arrow-back" size={22} color={BACK_ICON_COLOR} />
              </TouchableOpacity>
            </View>

            {/* Title + organizer */}
            <View style={styles.headerBlock}>
              <AppText style={styles.fullTitle}>Meeting with Lora Adom</AppText>

              <View style={styles.organizerRow}>
                <Image
                  source={require('@/assets/images/chat2.png')}
                  style={styles.organizerAvatar}
                />
                <View>
                  <AppText style={styles.organizerName}>Lora Adom</AppText>
                  <AppText style={styles.organizerRole}>Meeting organizer</AppText>
                </View>
              </View>
            </View>

            {/* Other members/messages – pushed low */}
            <ScrollView
              style={styles.messagesContainer}
              contentContainerStyle={{ paddingBottom: 40 }}
              showsVerticalScrollIndicator={false}
            >
              <View style={{ height: 120 }} />
              {MESSAGES.map(msg => (
                <View key={msg.id} style={styles.messageRow}>
                  <Image source={msg.avatar} style={styles.messageAvatar} />
                  <View>
                    <AppText style={styles.messageName}>{msg.name}</AppText>
                    <AppText style={styles.messageText}>{msg.text}</AppText>
                  </View>
                </View>
              ))}
            </ScrollView>

            {/* Controls on top of image */}
            <View style={styles.controlsRow}>
              {/* Mic */}
              <TouchableOpacity
                style={styles.controlCircle}
                onPress={toggleMic}
              >
                <Ionicons
                  name={isMicMuted ? 'mic-off-outline' : 'mic-outline'}
                  size={20}
                  color={isMicMuted ? '#F04438' : 'white'}
                />
              </TouchableOpacity>

              {/* Volume / speaker */}
              <TouchableOpacity
                style={styles.controlCircle}
                onPress={toggleSpeaker}
              >
                <Ionicons
                  name={
                    isSpeakerOn
                      ? 'volume-high-outline'
                      : 'volume-mute-outline'
                  }
                  size={20}
                  color={isSpeakerOn ? 'white' : '#F04438'}
                />
              </TouchableOpacity>

              {/* Video */}
              <TouchableOpacity
                style={styles.controlCircle}
                onPress={toggleVideo}
              >
                <Ionicons
                  name={isVideoOn ? 'videocam-outline' : 'videocam-off-outline'}
                  size={20}
                  color={isVideoOn ? 'white' : '#F04438'}
                />
              </TouchableOpacity>

              {/* Chat */}
              <TouchableOpacity
                style={[styles.controlCircle, styles.chatCircle]}
                onPress={toggleChat}
              >
                <Ionicons
                  name={
                    isChatOpen
                      ? 'chatbubble-ellipses'
                      : 'chatbubble-ellipses-outline'
                  }
                  size={20}
                  color="white"
                />
              </TouchableOpacity>

              {/* End call (X) */}
              <TouchableOpacity
                style={[styles.controlCircle, styles.endCircle]}
                onPress={handleGoBack}
              >
                <Ionicons name="close" size={20} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>
      </View>

      {/* Flat white bottom area with participants (scrollable) */}
      <View style={styles.whitePanel}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.participantsRow}
        >
          {PARTICIPANTS.map((src, index) => (
            <View key={index} style={styles.participantWrapper}>
              <Image source={src} style={styles.participantAvatar} />
              <TouchableOpacity
                style={styles.participantMicWrapper}
                onPress={() => toggleParticipantMic(index)}
              >
                <View style={styles.participantStatusOuter}>
                  <Ionicons
                    name={
                      mutedParticipants[index]
                        ? 'mic-off-outline'
                        : 'mic-outline'
                    }
                    size={12}
                    color={mutedParticipants[index] ? '#F04438' : COLORS.primary}
                  />
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

export default MeetingScreen;

const styles = StyleSheet.create({
  imageSection: {
    flex: 1,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
  },
  bg: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  content: {
    flex: 1,
    paddingTop: 16,
    paddingHorizontal: 20,
    paddingBottom: 16,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerBlock: {
    marginTop: 28,
    alignItems: 'flex-start',
  },
  fullTitle: {
    fontFamily: FONTS.opensan,
    fontSize: 34,
    fontWeight: '800',
    color: 'white',
  },
  organizerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
  },
  organizerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 10,
  },
  organizerName: {
    fontFamily: FONTS.opensan,
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
  },
  organizerRole: {
    fontFamily: FONTS.opensan,
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  messagesContainer: {
    flex: 1,
    marginTop: 8,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  messageAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  messageName: {
    fontFamily: FONTS.opensan,
    fontSize: 13,
    fontWeight: '600',
    color: NAME_COLOR,
  },
  messageText: {
    fontFamily: FONTS.opensan,
    fontSize: 12,
    color: TEXT_COLOR,
    marginTop: 2,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
  },
  controlCircle: {
    width: CONTROL_SIZE,
    height: CONTROL_SIZE,
    borderRadius: CONTROL_SIZE / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatCircle: {
    backgroundColor: 'rgba(32, 160, 144, 1)',
  },
  endCircle: {
    backgroundColor: '#F04438',
  },
  whitePanel: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 16,
  },
  participantsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  participantWrapper: {
    width: PARTICIPANT_SIZE,
    height: PARTICIPANT_SIZE,
    borderRadius: PARTICIPANT_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  participantAvatar: {
    width: PARTICIPANT_SIZE,
    height: PARTICIPANT_SIZE,
    borderRadius: PARTICIPANT_SIZE / 2,
  },
  participantMicWrapper: {
    position: 'absolute',
    bottom: 2,
    right: 4,
  },
  participantStatusOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
