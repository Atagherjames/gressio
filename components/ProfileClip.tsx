import { ProfileClipsProps } from '@/types/screen';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const GRID_SIZE = (width - 56) / 3; 

type Props = ProfileClipsProps & {
  grid?: boolean;
};

const ProfileClips: React.FC<Props> = ({ clips, grid }) => {
  const router = useRouter();

  if (grid) {
    // GRID MODE (CLIP tab) – 3 items per row, no FlatList
    return (
      <View style={styles.gridContainer}>
        {clips.map(item => (
          <TouchableOpacity 
            key={item.id} 
            style={styles.gridBox}
            activeOpacity={0.9}
            onPress={() => router.navigate(`/(tabs)/clips` as any)}
          >
            <Image source={item.image} style={styles.gridImage} />
            <View style={styles.overlay}>
              <Ionicons
                name="play-circle"
                size={30}
                color="white"
                style={styles.playIcon}
              />
            </View>
          </TouchableOpacity>
        ))}
      </View>
    );
  }

  // HORIZONTAL SCROLL MODE
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {clips.map(item => (
        <TouchableOpacity 
          key={item.id} 
          style={styles.clipBox}
          activeOpacity={0.9}
          onPress={() => router.navigate(`/(tabs)/clips` as any)}
        >
          <Image source={item.image} style={styles.clipImage} />
          <View style={styles.overlay}>
            <Ionicons
              name="play-circle"
              size={38}
              color="white"
              style={styles.playIcon}
            />
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  // horizontal list container
  container: {
    paddingHorizontal: 8,
  },

  // horizontal clip card
  clipBox: {
    overflow: 'hidden',
    marginRight: 9,
    backgroundColor: '#333',
    width: 110,
    height: 135,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clipImage: {
    width: 110,
    height: 135,
  },

  // grid container for CLIP tab
  gridContainer: {
    paddingHorizontal: 12,
    marginTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap', 
  },
  gridBox: {
    width: GRID_SIZE,
    height: GRID_SIZE,
    margin: 4,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridImage: {
    width: GRID_SIZE,
    height: GRID_SIZE,
    resizeMode: 'cover',
  },

  // common overlay and icon
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  playIcon: {
    opacity: 0.91,
  },
});

export default ProfileClips;
