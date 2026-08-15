import React from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, Dimensions } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import QuizPencil from '@/components/icons/QuizPencil';
import QuizProgress from '@/components/icons/QuizProgress';
import { QuizResultsModalProps } from '@/types/screen';

const { width } = Dimensions.get('window');

const QuizResultsModal: React.FC<QuizResultsModalProps> = ({
  visible,
  onClose,
  score,
  totalQuestions,
  totalQuizzesThisMonth,
  questionsAttempted,
  progress
}) => {
  const radius = 80;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / totalQuestions) * circumference;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Waves Background */}
          <Svg width="100%" height={150} style={styles.waves} viewBox="0 0 300 150">
            <Path d="M-20,20 Q100,80 200,-20" stroke={COLORS.blueLighterOverlay} strokeWidth="1.5" fill="none" />
            <Path d="M-20,40 Q120,100 250,-20" stroke={COLORS.blueLighterOverlay} strokeWidth="1.5" fill="none" />
          </Svg>

          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <AppText style={styles.closeText}>CLOSE</AppText>
              <Ionicons name="close" size={16} color={COLORS.primary} />
            </TouchableOpacity>
          </View>

          {/* Title Area */}
          <View style={styles.titleArea}>
            <AppText style={styles.titleText}>You have answered total</AppText>
            <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
              <AppText style={styles.titleHighlight}>{totalQuizzesThisMonth} quizzes </AppText>
              <AppText style={styles.titleText}>this month!</AppText>
            </View>
          </View>

          {/* Circular Progress */}
          <View style={styles.chartContainer}>
            <Svg width={200} height={200} viewBox="0 0 200 200">
              {/* Background Circle */}
              <Circle
                cx={100}
                cy={100}
                r={radius}
                stroke={COLORS.white}
                strokeWidth={strokeWidth}
                fill="none"
              />
              {/* Progress Circle */}
              <Circle
                cx={100}
                cy={100}
                r={radius}
                stroke={COLORS.bluePurple}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="none"
                rotation="-90"
                origin="100, 100"
              />
            </Svg>
            <View style={styles.scoreContainer}>
              <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
                <AppText style={styles.scoreNum}>{score}</AppText>
                <AppText style={styles.scoreTotal}> /{totalQuestions}</AppText>
              </View>
              <AppText style={styles.scoreLabel}>Your Score</AppText>
            </View>
          </View>

          {/* Bottom Cards */}
          <View style={styles.cardsRow}>
            {/* Quiz Created */}
            <View style={styles.leftCard}>
              <View style={styles.cardHeader}>
                <AppText style={styles.leftCardNum}>{questionsAttempted}</AppText>
                <QuizPencil />
              </View>
              <AppText style={styles.cardLabelDark}>Questions Attempted</AppText>
            </View>

            {/* Progress */}
            <View style={styles.rightCard}>
              <View style={styles.cardHeader}>
                <AppText style={styles.rightCardNum}>{progress}</AppText>
                <QuizProgress />
              </View>
              <AppText style={styles.cardLabelLight}>Progress</AppText>
            </View>
          </View>

        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.modalOverlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: width * 0.9,
    backgroundColor: COLORS.modalBg,
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    overflow: 'hidden',
  },
  waves: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  header: {
    width: '100%',
    alignItems: 'flex-end',
    marginBottom: 20,
    zIndex: 1,
  },
  closeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  closeText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
  },
  titleArea: {
    alignItems: 'center',
    marginBottom: 30,
    zIndex: 1,
  },
  titleText: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
  },
  titleHighlight: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.bluePurple,
  },
  chartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  scoreContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  scoreNum: {
    fontSize: 44,
    fontWeight: '900',
    color: COLORS.primary,
  },
  scoreTotal: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  scoreLabel: {
    fontSize: 16,
    color: COLORS.textMuted,
    marginTop: -4,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
  },
  leftCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 20,
    paddingBottom: 16,
    justifyContent: 'space-between',
    minHeight: 110,
  },
  rightCard: {
    flex: 1,
    backgroundColor: COLORS.bluePurple,
    borderRadius: 24,
    padding: 20,
    paddingBottom: 16,
    justifyContent: 'space-between',
    minHeight: 110,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftCardNum: {
    fontSize: 42,
    fontWeight: '900',
    color: COLORS.primary,
    lineHeight: 46,
  },
  rightCardNum: {
    fontSize: 42,
    fontWeight: '900',
    color: COLORS.white,
    lineHeight: 46,
  },
  cardLabelDark: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.primary,
  },
  cardLabelLight: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.white,
  },
});

export default QuizResultsModal;
