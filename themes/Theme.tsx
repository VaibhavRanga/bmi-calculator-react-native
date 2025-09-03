import { useColorScheme } from 'react-native';

const COLORS = {
  light: {
    background: '#f3f3f3',
    statusBarColor:'beige',
    statusBarContentColor: 'dark-content',
    backgroundHighlight: '#cfe6ee',
    cardBackground: '#fff',
    cardOutline: '#dae1e7',
    textPrimary: '#000',
    textSecondary: '#404756',
    gradients: {
      background: ['#f8fafc', '#c2d1e6'],
      surface: ['#ffffff', '#f8fafc'],
      primary: ['#3b82f6', '#1d4ed8'],
      success: ['#10b981', '#059669'],
      warning: ['#f59e0b', '#d97706'],
      danger: ['#ef4444', '#dc2626'],
    }
  },
  dark: {
    background: '#000',
    statusBarColor: 'darkgrey',
    statusBarContentColor: 'light-content',
    backgroundHighlight: '#193c47',
    cardBackground: '#222',
    cardOutline: '#444',
    textPrimary: '#fff',
    textSecondary: '#c0c1c4',
    gradients: {
      background: ['#0f172a', '#1e293b'],
      surface: ['#1e293b', '#334155'],
      primary: ['#3b82f6', '#1d4ed8'],
      success: ['#10b981', '#059669'],
      warning: ['#f59e0b', '#d97706'],
      danger: ['#ef4444', '#dc2626']
    }
  }
};

export type Theme = {
  colors: {
    background: string,
    statusBarColor: string,
    statusBarContentColor: 'light-content' | 'dark-content',
    backgroundHighlight: string,
    cardBackground: string,
    cardOutline: string,
    textPrimary: string,
    textSecondary: string,
    gradients: {
      background: [string, string],
      surface: [string, string],
      primary: [string, string],
      success: [string, string],
      warning: [string, string],
      danger: [string, string]
    }
  }
};

export function useTheme(): Theme {
  const colorScheme = useColorScheme();

  return {
    colors: COLORS[colorScheme === 'dark' ? 'dark' : 'light'] as Theme["colors"]
  };
}
