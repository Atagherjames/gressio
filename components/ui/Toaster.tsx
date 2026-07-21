import React, { useEffect } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import AppText from '@/components/ui/AppText';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useToastStore } from '@/store/toastStore';
import type { ToastConfig } from '@/types/toast';

const ToastItem: React.FC<{ toast: ToastConfig; index: number }> = ({ toast, index }) => {
  const hideToast = useToastStore((state) => state.hideToast);
  // Start close to 0 so it appears instantly right when the error happens
  const translateY = useSharedValue(-50);
  const opacity = useSharedValue(0);

  const dismiss = () => {
    'worklet';
    translateY.value = withTiming(-70, { duration: 180 });
    opacity.value = withTiming(0, { duration: 160 }, () => {
      runOnJS(hideToast)(toast.id);
    });
  };

  useEffect(() => {
    // Snappy, instant entrance animation
    translateY.value = withSpring(0, {
      damping: 22,
      stiffness: 420,
    });
    opacity.value = withTiming(1, { duration: 80 });

    // Auto dismiss timer
    const durationMs = (toast.duration && toast.duration > 0 ? toast.duration : 3.8) * 1000;
    const timer = setTimeout(() => {
      dismiss();
    }, durationMs);

    return () => clearTimeout(timer);
  }, [toast.id]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value + index * 6 }],
    opacity: opacity.value,
  }));

  const getPresetStyles = () => {
    switch (toast.preset) {
      case 'error':
        return {
          iconName: 'alert-circle' as const,
          iconColor: '#EF4444',
          badgeBg: 'rgba(239, 68, 68, 0.15)',
          borderColor: 'rgba(239, 68, 68, 0.3)',
        };
      case 'done':
        return {
          iconName: 'check-circle' as const,
          iconColor: '#10B981',
          badgeBg: 'rgba(16, 185, 129, 0.15)',
          borderColor: 'rgba(16, 185, 129, 0.3)',
        };
      case 'warn':
        return {
          iconName: 'alert-triangle' as const,
          iconColor: '#F59E0B',
          badgeBg: 'rgba(245, 158, 11, 0.15)',
          borderColor: 'rgba(245, 158, 11, 0.3)',
        };
      case 'info':
      default:
        return {
          iconName: 'info' as const,
          iconColor: '#3B82F6',
          badgeBg: 'rgba(59, 130, 246, 0.15)',
          borderColor: 'rgba(59, 130, 246, 0.3)',
        };
    }
  };

  const presetStyle = getPresetStyles();

  return (
    <Animated.View style={[styles.card, { borderColor: presetStyle.borderColor }, animatedStyle]}>
      <View style={[styles.iconBadge, { backgroundColor: presetStyle.badgeBg }]}>
        <Feather name={presetStyle.iconName} size={20} color={presetStyle.iconColor} />
      </View>
      <View style={styles.textContainer}>
        <AppText style={styles.title} numberOfLines={1}>
          {toast.title}
        </AppText>
        {toast.message ? (
          <AppText style={styles.message} numberOfLines={4}>
            {toast.message}
          </AppText>
        ) : null}
      </View>
      <Pressable
        onPress={() => dismiss()}
        style={({ pressed }) => [styles.dismissBtn, pressed && { opacity: 0.6 }]}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        <Feather name="x" size={18} color="#71717A" />
      </Pressable>
    </Animated.View>
  );
};

export const Toaster: React.FC<{ position?: string }> = () => {
  const toasts = useToastStore((state) => state.toasts);
  const insets = useSafeAreaInsets();

  if (toasts.length === 0) {
    return null;
  }

  return (
    <View
      style={[
        styles.container,
        { top: Math.max(insets.top, Platform.OS === 'android' ? 24 : 16) + 6 },
      ]}
      pointerEvents="box-none"
    >
      {toasts.map((toast, index) => (
        <ToastItem key={toast.id} toast={toast} index={index} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 999999,
    paddingHorizontal: 16,
  },
  card: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: '#18181B',
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 12,
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F4F4F5',
    letterSpacing: 0.2,
  },
  message: {
    fontSize: 13,
    fontWeight: '400',
    color: '#A1A1AA',
    marginTop: 3,
    lineHeight: 18,
  },
  dismissBtn: {
    padding: 6,
    marginLeft: 8,
  },
});
