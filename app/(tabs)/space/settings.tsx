import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { useAuth } from '@/hooks/ctx';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

const TAB_BAR_HEIGHT = 90;

const ProfileSettingsScreen: React.FC = () => {
  const { logout, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      setLoading(true);
      await logout();
    } finally {
      setLoading(false);
    }
  };

  const displayName = user?.username || user?.identifier?.split('@')[0] || 'JOHNSON SARAH';
  const displayEmail = user?.identifier || 'johnsonsarah@gmail.com';

  return (
    <ScreenWrapper bg={COLORS.milky}>
      {/* global spinner overlay */}
      <Spinner visible={loading} color={COLORS.primary} />

      {/* Top bar */}
      <AppHeader title="PROFILE" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        showsVerticalScrollIndicator={false}
      >
        {/* Dark header section with curved bottom */}
        <View style={styles.header}>
          <View style={styles.headerTopRow}>
            <Text style={styles.headerTitle}>PROFILE</Text>
            {user?.profileImage ? (
              <Image source={{ uri: user.profileImage }} style={styles.headerAvatarSmall} />
            ) : (
              <View style={[styles.headerAvatarSmall, { justifyContent: 'center', alignItems: 'center', backgroundColor: '#312E3F' }]}>
                <Ionicons name="person" size={16} color="#fff" />
              </View>
            )}
          </View>

          <View style={styles.headerContent}>
            {user?.profileImage ? (
              <Image source={{ uri: user.profileImage }} style={styles.headerAvatar} />
            ) : (
              <View style={[styles.headerAvatar, { justifyContent: 'center', alignItems: 'center', backgroundColor: '#312E3F' }]}>
                <Ionicons name="person" size={40} color="#fff" />
              </View>
            )}
            <View style={styles.headerInfo}>
              <Text style={styles.headerName}>{displayName}</Text>
              <Text style={styles.headerEmail}>{displayEmail}</Text>

              <TouchableOpacity style={styles.editButton} onPress={() => router.push("/(tabs)/space/edit")}>
                <Text style={styles.editButtonText}>EDIT</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Floating light card */}
        <View style={styles.card}>
          {/* Account */}
          <Text style={styles.sectionTitle}>Account</Text>
          <SettingsRow icon="person-circle-outline" label="Edit profile" onPress={() => router.push("/(tabs)/space/edit")} />
          <SettingsRow icon="shield-checkmark-outline" label="Security" />
          <SettingsRow icon="lock-closed-outline" label="Privacy" />

          {/* Support & About */}
          <Text style={styles.sectionTitle}>Support & About</Text>
          <SettingsRow icon="card-outline" label="My Subscription" />
          <SettingsRow icon="help-circle-outline" label="Help & Support" />
          <SettingsRow icon="document-text-outline" label="Terms and Policies" />

          {/* Cache & cellular */}
          <Text style={styles.sectionTitle}>Cache & cellular</Text>
          <SettingsRow icon="trash-outline" label="Free up space" />
          <SettingsRow icon="cellular-outline" label="Data Saver" />

          {/* Actions */}
          <Text style={styles.sectionTitle}>Actions</Text>
          <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
            <Text style={styles.signOutText}>SIGN OUT</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

type RowProps = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  onPress?: () => void;
};

const SettingsRow: React.FC<RowProps> = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.row} onPress={onPress}>
    <View style={styles.rowLeft}>
      <Ionicons name={icon} size={20} color={COLORS.primary} />
      <Text style={styles.rowLabel}>{label}</Text>
    </View>
    <Ionicons name="chevron-forward" size={18} color={COLORS.primary} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  scroll: {
    backgroundColor: COLORS.milky,
  },

  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 8,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    overflow: 'hidden', 
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 14,
    letterSpacing: 1,
  },
  headerAvatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16,
  },
  headerInfo: {
    flex: 1,
  },
  headerName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  headerEmail: {
    color: '#D0D0D0',
    fontSize: 12,
    marginTop: 4,
    marginBottom: 10,
  },
  editButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 25,
    paddingVertical: 2,
    borderRadius: 16,
    backgroundColor: COLORS.blue,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },

  // central rounded card
  card: {
    marginHorizontal: 16,
    marginTop: -24,
    backgroundColor: '#F4F4F7',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#312E3F',
    marginTop: 12,
    marginBottom: 4,
  },

  // rows without horizontal rules
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rowLabel: {
    marginLeft: 10,
    fontSize: 14,
    color: COLORS.primary ?? '#222',
  },

  signOutButton: {
    marginTop: 10,
    backgroundColor: '#C7C1FF',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOutText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 0.5,
  },
});

export default ProfileSettingsScreen;
