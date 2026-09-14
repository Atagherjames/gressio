import { deleteAccountRequest } from '@/api/routes/user';
import ScreenWrapper from '@/components/ScreenWrapper';
import TermsModal from '@/components/TermsModal';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useAuth } from '@/hooks/ctx';
import { toast } from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

const TAB_BAR_HEIGHT = 90;

const ProfileSettingsScreen: React.FC = () => {
  const { logout, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [termsVisible, setTermsVisible] = useState(false);
  const router = useRouter();

  const handleEditProfile = () => {
    router.push("/edit-profile");
  };

  const goBack = () => {
    router.back();
  };

  const handleSignOut = async () => {
    try {
      setLoading(true);
      await logout();
      router.replace('/(auth)/login' as any);
    } catch {
      router.replace('/(auth)/login' as any);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete your account?\n\nIn accordance with Google Play data protection rules, your profile and content will be deactivated immediately and permanently purged after a 30-day grace period. You can cancel this deletion at any time within 30 days simply by logging back in.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Schedule Deletion',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);
              await deleteAccountRequest();
              toast({
                title: 'Account Deletion Scheduled',
                message: 'Your account will be permanently deleted after 30 days.',
                preset: 'done',
              });
              await logout();
              router.replace('/(auth)/login' as any);
            } catch (err: any) {
              Alert.alert('Error', err?.response?.data?.message || 'Failed to process account deletion. Please contact support.');
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  const handleOpenUrl = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        setTermsVisible(true);
      }
    } catch {
      setTermsVisible(true);
    }
  };

  const displayName = user?.username || user?.identifier?.split('@')[0] || 'JOHNSON SARAH';
  const displayEmail = user?.identifier || '';

  return (
    <ScreenWrapper bg={COLORS.milky}>
      {/* global spinner overlay */}
      <Spinner visible={loading} color={COLORS.primary} />

      {/* Top bar */}
      <AppHeader
        title="PROFILE"
        left={
          <TouchableOpacity onPress={goBack}>
            <Ionicons name="arrow-back" size={22} color={COLORS.white} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        showsVerticalScrollIndicator={false}
      >
        {/* Dark header section with curved bottom */}
        <View style={styles.header}>
          <View style={styles.headerTopRow}>
            <AppText style={styles.headerTitle}>PROFILE</AppText>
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
              <AppText style={styles.headerName}>{displayName}</AppText>
              <AppText style={styles.headerEmail}>{displayEmail}</AppText>

              <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
                <AppText style={styles.editButtonText}>EDIT</AppText>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Floating light card */}
        <View style={styles.card}>
          {/* Account */}
          <AppText style={styles.sectionTitle}>Account</AppText>
          <SettingsRow icon="person-circle-outline" label="Edit profile" onPress={handleEditProfile} />
          {/* <SettingsRow icon="shield-checkmark-outline" label="Security" />
          <SettingsRow icon="lock-closed-outline" label="Privacy" /> */}

          {/* Support & About */}
          <AppText style={styles.sectionTitle}>Support & About</AppText>
          {/* <SettingsRow
            icon="shield-checkmark-outline"
            label="Privacy Policy"
            onPress={() => handleOpenUrl(LEGAL_LINKS.PRIVACY_POLICY)}
          />
          <SettingsRow
            icon="document-text-outline"
            label="Terms of Service"
            onPress={() => handleOpenUrl(LEGAL_LINKS.TERMS_OF_SERVICE)}
          />
          <SettingsRow
            icon="reader-outline"
            label="Content Guidelines"
            onPress={() => handleOpenUrl(LEGAL_LINKS.CONTENT_POLICY)}
          /> */}
          <SettingsRow
            icon="document-text-outline"
            label="Terms and Policies"
            onPress={() => setTermsVisible(true)}
          />

          {/* Actions */}
          <AppText style={styles.sectionTitle}>Actions</AppText>
          <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
            <AppText style={styles.signOutText}>SIGN OUT</AppText>
          </TouchableOpacity>

          {/* Danger Zone */}
          {/* <AppText style={[styles.sectionTitle, { color: COLORS.red, marginTop: 20 }]}>
            Danger Zone
          </AppText> */}
          <TouchableOpacity
            style={styles.deleteAccountButton}
            onPress={handleDeleteAccount}
            activeOpacity={0.8}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="trash-outline" size={16} color="#DC2626" style={{ marginRight: 6 }} />
              <AppText style={styles.deleteAccountText}>DELETE ACCOUNT</AppText>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <TermsModal visible={termsVisible} onClose={() => setTermsVisible(false)} />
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
      <AppText style={styles.rowLabel}>{label}</AppText>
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
  deleteAccountButton: {
    marginTop: 8,
    backgroundColor: '#FEE2E2',
    borderColor: '#FCA5A5',
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteAccountText: {
    color: '#DC2626',
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 0.5,
  },
});

export default ProfileSettingsScreen;
