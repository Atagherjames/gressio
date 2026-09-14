// hooks/useSideMenu.ts
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Animated, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const MENU_WIDTH = width * 0.7;

const useSideMenu = () => {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuAnim = useRef(new Animated.Value(-MENU_WIDTH)).current;

  const openMenu = () => {
    setIsMenuOpen(true);
    Animated.timing(menuAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const closeMenu = () => {
    Animated.timing(menuAnim, {
      toValue: -MENU_WIDTH,
      duration: 250,
      useNativeDriver: false,
    }).start(() => setIsMenuOpen(false));
  };

  const handleMenuItemPress = (route: string) => {
    router.navigate(route as any);
    closeMenu();
  };

  return {
    isMenuOpen,
    menuAnim,
    openMenu,
    closeMenu,
    handleMenuItemPress,
    MENU_WIDTH,
  };
};

export default useSideMenu;
