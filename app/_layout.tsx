import '../global.css';
import { Stack } from 'expo-router';
import { View } from 'react-native';
import { AuthProvider } from '../lib/store';
import { SidebarProvider } from '../lib/sidebar-context';
import { LanguageProvider } from '../lib/i18n/language-context';
import { FontSizeProvider } from '../lib/theme/font-size-context';
import { Sidebar } from '../components/Sidebar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { PortalHost } from '@rn-primitives/portal';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <FontSizeProvider>
          <AuthProvider>
            <SidebarProvider>
              {/* Green status bar on Android; translucent so content draws behind on iOS */}
              <StatusBar style="light" translucent backgroundColor="#16a34a" />
              <View style={{ flex: 1, backgroundColor: '#16a34a' }}>
                <Stack screenOptions={{ headerShown: false }}>
                  <Stack.Screen name="index" />
                  <Stack.Screen name="(auth)" />
                  <Stack.Screen name="(tabs)" />
                  <Stack.Screen
                    name="qr-display"
                    options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
                  />
                  <Stack.Screen
                    name="report-submit"
                    options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
                  />
                </Stack>

                <Sidebar />
              </View>
              <PortalHost />
            </SidebarProvider>
          </AuthProvider>
        </FontSizeProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
