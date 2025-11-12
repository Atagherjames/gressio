import { ProfileHeaderProps } from "@/.expo/types/screen";
import Bio from "@/assets/images/icons/bio.svg";
import Hamburger from "@/assets/images/icons/hamburger.svg";
import COLORS from '@/constants/colors';
import { formatStat } from '@/hooks/function';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  username,
  bio,
  followers,
  following,
  likes,
  profilePic,
}) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={COLORS.white} />
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
        <TouchableOpacity>
          <Hamburger width={24} height={24} />
        </TouchableOpacity>
      </View>
      <Image source={profilePic} style={styles.avatar} />
      <Text style={styles.username}>{username}</Text>
      <View style={styles.bioRow}>
        <Text style={styles.bio}>{bio}</Text>
        <Bio width={13} height={13} style={styles.bioIcon} />
      </View>
      <View style={styles.stats}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{formatStat(followers)}</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{formatStat(following)}</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{formatStat(likes)}</Text>
          <Text style={styles.statLabel}>Likes</Text>
        </View>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.messageBtn}>
          <Text style={styles.btnMessageText}>MESSAGE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.followBtn}>
          <Text style={styles.btnText}>FOLLOW</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginBottom: 10, marginTop: 8 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 14,
    marginBottom: 4,
  },
  avatar: { width: 74, height: 74, borderRadius: 37, marginBottom: 6 },
  username: { color: COLORS.white, fontSize: 17, fontWeight: '700' },
  bioRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  bio: { color: COLORS.white, fontSize: 12, marginBottom: 6 },
  bioIcon: { marginLeft: 5 },
  stats: { flexDirection: 'row', justifyContent: 'center', gap: 18, marginTop: 10 },
  statBox: { alignItems: 'center', width: 90 },
  statNumber: { color: COLORS.white, fontWeight: 'bold', fontSize: 17 },
  statLabel: { color: COLORS.grey, fontSize: 11 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 20 },
  messageBtn: { backgroundColor: '#BFC3FF', borderColor: "#BFC3FF", borderWidth: 1, borderRadius: 8, paddingVertical: 7, paddingHorizontal: 28 },
  followBtn: { backgroundColor: "#563CF9", borderRadius: 8, paddingVertical: 7, paddingHorizontal: 28 },
  btnText: { color: COLORS.white, fontWeight: '600' },
  btnMessageText: { color: "#312E3F", fontWeight: '600' }
});

export default ProfileHeader;
