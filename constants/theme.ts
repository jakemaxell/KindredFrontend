/**
 * Kindred - Dark theme for BookTok and motorcycle enthusiasts.
 * Ember-inspired palette: warm oranges, ambers, deep blacks.
 */

import { Platform } from 'react-native';

// Kindred accent: warm glow
const emberOrange = '#E85D04';
const emberAmber = '#F48C06';
const emberDark = '#0D0D0D';
const emberGray = '#1A1A1A';
const emberBorder = '#2D2D2D';

export const Colors = {
  light: {
    text: '#ECEDEE',
    background: emberDark,
    tint: emberOrange,
    icon: '#9BA1A6',
    tabIconDefault: '#6B7280',
    tabIconSelected: emberOrange,
    card: emberGray,
    cardBorder: emberBorder,
    ember: emberOrange,
    emberMuted: emberAmber,
  },
  dark: {
    text: '#ECEDEE',
    background: emberDark,
    tint: emberOrange,
    icon: '#9BA1A6',
    tabIconDefault: '#6B7280',
    tabIconSelected: emberOrange,
    card: emberGray,
    cardBorder: emberBorder,
    ember: emberOrange,
    emberMuted: emberAmber,
  },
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
