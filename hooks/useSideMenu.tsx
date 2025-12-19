// hooks/useSideMenu.ts
import { useState } from 'react';
import { Animated, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const MENU_WIDTH = width * 0.7;

const useSideMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuAnim] = useState(new Animated.Value(-MENU_WIDTH));

  const openMenu = () => {
    setIsMenuOpen(true);
    Animated.timing(menuAnim, {
      toValue: 0,
      duration: 220,
      useNativeDriver: false,
    }).start();
  };

  const closeMenu = () => {
    Animated.timing(menuAnim, {
      toValue: -MENU_WIDTH,
      duration: 200,
      useNativeDriver: false,
    }).start(() => setIsMenuOpen(false));
  };

  const handleMenuItemPress = (route: string) => {
    // router.push(route);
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
