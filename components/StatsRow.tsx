import Globe from "@/assets/images/icons/globe.svg";
import Rank from "@/assets/images/icons/rank.svg";
import Star from "@/assets/images/icons/star.svg";
import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '@/components/ui/AppText';

type Props = {
  unfinishedPercent?: number;
  finishedPercent?: number;
  schoolRankPercent?: number;
};

const StatsRow: React.FC<Props> = ({
  unfinishedPercent = 0,
  finishedPercent = 0,
  schoolRankPercent = 0,
}) => (
  <View style={styles.statsRow}>
    {/* Stat Item: Unfinished */}
    <View style={styles.statItem}>
      <Star width={25} height={25}  />
      <AppText style={styles.statLabel}>UNFINISHED</AppText>
      <AppText style={styles.statNumber}>{unfinishedPercent}%</AppText>
    </View>
    {/* Divider */}
    <View style={styles.verticalDivider} />
    {/* Stat Item: Finished */}
    <View style={styles.statItem}>
      <Globe width={25} height={25}  />
      <AppText style={styles.statLabel}>FINISHED</AppText>
      <AppText style={styles.statNumber}>{finishedPercent}%</AppText>
    </View>
    {/* Divider */}
    <View style={styles.verticalDivider} />
    {/* Stat Item: Rank */}
    <View style={styles.statItem}>
      <Rank width={25} height={25} />
      <AppText style={styles.statLabel}>SCHOOL RANK</AppText>
      <AppText style={styles.statNumber}>{schoolRankPercent}%</AppText>
    </View>
  </View>
);

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    backgroundColor: "#6A5AE0",
    borderRadius: 20,
    alignItems: 'center',
    padding: 10,
    paddingBottom: 20,  
    paddingTop: 20,
    marginHorizontal: 14,
    marginTop: 18,
    marginBottom: 8,
    height:100,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  statLabel: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
    marginTop: 4,
    textAlign: 'center',
  },
  statNumber: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 17,
    marginTop: 2,
    textAlign: 'center',
  },
  verticalDivider: {
    width: 0.94,
    height: 53.97,
    backgroundColor: '#FFFFFF1A',
    marginHorizontal: 6,
    alignSelf: 'center',
  },
});

export default StatsRow;
