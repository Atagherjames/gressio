import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, ImageStyle, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

interface AvatarProps {
  uri?: string | null;
  source?: any;
  size?: number;
  iconSize?: number;
  style?: StyleProp<ImageStyle & ViewStyle>;
  backgroundColor?: string;
  iconColor?: string;
}

const Avatar: React.FC<AvatarProps> = ({
  uri,
  source,
  size = 36,
  iconSize,
  style,
  backgroundColor = COLORS.blue,
  iconColor = COLORS.white,
}) => {
  const [imageError, setImageError] = useState(false);

  const imageUri = uri || (typeof source === 'object' && source?.uri ? source.uri : (typeof source === 'string' ? source : null));

  if (imageUri && !imageError) {
    return (
      <Image
        source={{ uri: imageUri }}
        style={[
          styles.image,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
          style,
        ]}
        onError={() => setImageError(true)}
      />
    );
  }

  const calculatedIconSize = iconSize || Math.round(size * 0.55);

  return (
    <View
      style={[
        styles.placeholder,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor,
        },
        style,
      ]}
    >
      <Ionicons name="person" size={calculatedIconSize} color={iconColor} />
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    backgroundColor: '#312E3F',
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Avatar;
