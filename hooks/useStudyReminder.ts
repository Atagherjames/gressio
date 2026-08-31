import { useTabStore } from '@/store/tabStore';
import { router, useSegments } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';

const STUDY_REMINDER_DURATION_MS = 15 * 60 * 1000;
const SNOOZE_DURATION_MS = 5 * 60 * 1000;

const STUDY_SCREENS = [
  'material',
  'courses',
  'answer-pq',
  'course-outline',
  'add-course',
];

export function useStudyReminder() {
  const segments = useSegments();
  const { activeTab } = useTabStore();
  const [showReminder, setShowReminder] = useState(false);
  const [minutesAway, setMinutesAway] = useState(15);

  const awayStartTimeRef = useRef<number | null>(null);
  const appStateRef = useRef<AppStateStatus>(AppState.currentState);

  const isStudySection = useCallback(() => {
    const isSegmentStudy = segments.some((segment) =>
      STUDY_SCREENS.some((studyScreen) =>
        typeof segment === 'string' && segment.toLowerCase().includes(studyScreen)
      )
    );
    const isTabStudy = activeTab === 'material';
    return isSegmentStudy || isTabStudy;
  }, [segments, activeTab]);

  useEffect(() => {
    const onStudyScreen = isStudySection();

    if (onStudyScreen) {
      awayStartTimeRef.current = null;
      setShowReminder(false);
    } else {
      if (!awayStartTimeRef.current) {
        awayStartTimeRef.current = Date.now();
      }
    }
  }, [isStudySection]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (
        appStateRef.current === 'active' &&
        awayStartTimeRef.current &&
        !isStudySection() &&
        !showReminder
      ) {
        const elapsedMs = Date.now() - awayStartTimeRef.current;
        if (elapsedMs >= STUDY_REMINDER_DURATION_MS) {
          const elapsedMins = Math.max(1, Math.round(elapsedMs / (60 * 1000)));
          setMinutesAway(elapsedMins);
          setShowReminder(true);
        }
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isStudySection, showReminder]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      appStateRef.current = nextAppState;
    });
    return () => subscription.remove();
  }, []);

  const resumeStudy = useCallback(() => {
    setShowReminder(false);
    awayStartTimeRef.current = null;
    router.navigate('/(tabs)/material' as any);
  }, []);

  const snooze = useCallback(() => {
    setShowReminder(false);
    awayStartTimeRef.current = Date.now() - (STUDY_REMINDER_DURATION_MS - SNOOZE_DURATION_MS);
  }, []);

  const dismiss = useCallback(() => {
    setShowReminder(false);
    awayStartTimeRef.current = Date.now();
  }, []);

  return {
    showReminder,
    minutesAway,
    resumeStudy,
    snooze,
    dismiss,
  };
}
