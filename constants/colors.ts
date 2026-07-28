const COLORS = {
  primary: '#111827',
  secondary: '#7D53DE',
  background: '#FFFFFF',
  milky: "#EEF0FF",
  blue: "#563CF9", 
  blueLight: "#3B82F6",
  blueLighter: "#BFC3FF",
  blueLightest: "#C5C6FF",
  white: '#FFFFFF',
  grey: '#9CA3AF',
  darkSlate: '#1E293B',
  red:"#E8083E",
  black: "#050404ff",
  tabColor: "#938DA4",
  yellow: "#FACC15",
  tabBgGradient: ['#111827', '#563CF9'] as const, // Added for tab bar & active study button
  tabIconActive: "#BFC3FF", // For active tab icon background/color
  studyIconBg: "#563CF9", // For inactive central study icon container
  studyIconShadow: "#2C267B80", // Shadow for central study icon
};

export default COLORS;