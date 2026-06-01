import { DarkTheme, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from '@/context/AppContext';
import AppTabs from '@/components/app-tabs';

export default function RootLayout() {
  // Force dark theme for CreatorOS premium look
  return (
    <AppProvider>
      <ThemeProvider value={DarkTheme}>
        <StatusBar style="light" />
        <AppTabs />
      </ThemeProvider>
    </AppProvider>
  );
}
