import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },

  // Brand Colors
  primary: '#21065ba6', // The deep teal from your floating button
  secondary: '#666', // The vibrant orange from your "Book Now" button
  accent: '#7000FF',    // Deep purple for "Featured" highlights
  searchBar: '#f5f5f7',
  // Neutral Palette
  background_opacity: '#5d35b347',
  background: '#fff',
  backgroundlight: '#f8f2e7ff',
  backgroundInput: '#edededba',
  surface: '#FFFFFF',

  text_dark: '#1A1A1A',
  text_light: '#fff',
  title: '#271351b9',
  textSecondary: '#666666',
  border: '#E0E0E0',

  // Semantic Colors
  success: '#4CAF50',
  error: '#D32F2F',
  warning: '#FFC107',
  info: '#2196F3',

  // Status/Category Colors
  concert: '#FF4081',
  tech: '#00E5FF',
  art: '#AA00FF',

  shadow: '#030009ff',
  button_primary: '#21065ba6',
  button_secondary: '#f27d11'
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const theme = {
  ...MD3LightTheme,
  ...MD3DarkTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: Colors.primary,
    secondary: Colors.secondary,
    tertiary: Colors.accent,
    background_opacity: Colors.background_opacity,
    bacground: Colors.background,
    surface: Colors.surface,
    outline: Colors.border,
  },
  roundness: 12, // Modern, softer corners for your cards
};
