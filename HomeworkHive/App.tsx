import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { CelebrationToast, ErrorBoundary } from './src/components';
import { AuthProvider, DataProvider, useData } from './src/context';
import { AppNavigator } from './src/navigation';
import { ThemeProvider, useAppTheme } from './src/theme';

function RootApp() {
  const { isDark } = useAppTheme();
  const { celebration, dismissCelebration } = useData();
  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <AppNavigator />
      <CelebrationToast message={celebration} onDismiss={dismissCelebration} />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <ThemeProvider>
          <DataProvider>
            <AuthProvider>
              <RootApp />
            </AuthProvider>
          </DataProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}
