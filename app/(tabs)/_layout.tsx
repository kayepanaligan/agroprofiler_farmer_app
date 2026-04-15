import { View } from 'react-native';
import { Tabs } from 'expo-router';
import { BottomTabBar } from '../../components/BottomTabBar';

export default function TabsLayout() {
  return (
    // Green wrapper: fills any gap the navigator leaves above screen content
    <View style={{ flex: 1, backgroundColor: '#16a34a' }}>
      <Tabs
        tabBar={(props) => <BottomTabBar {...props} />}
        screenOptions={{ headerShown: false }}
      >
        {/* ── 4 primary tabs ── */}
        <Tabs.Screen name="index"       options={{ title: 'Home'        }} />
        <Tabs.Screen name="farms"       options={{ title: 'My Farms'    }} />
        <Tabs.Screen name="allocations" options={{ title: 'Allocations' }} />
        <Tabs.Screen name="profile"     options={{ title: 'Profile'     }} />

        {/* Reports stays routable but is not shown in the bottom bar */}
        <Tabs.Screen name="reports" options={{ title: 'Reports', href: null }} />
        
        {/* Chatbot - accessible but not in bottom bar */}
        <Tabs.Screen name="chatbot" options={{ title: 'Chatbot', href: null }} />
        
        {/* Settings - accessible but not in bottom bar */}
        <Tabs.Screen name="settings" options={{ title: 'Settings', href: null }} />
        
        {/* Notifications - accessible but not in bottom bar */}
        <Tabs.Screen name="notifications" options={{ title: 'Notifications', href: null }} />
        
        {/* About - accessible but not in bottom bar */}
        <Tabs.Screen name="about" options={{ title: 'About', href: null }} />
      </Tabs>
    </View>
  );
}
