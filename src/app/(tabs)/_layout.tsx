import { Tabs } from 'expo-router';

import { TabExploreIcon, TabHomeIcon, TabMessagesIcon, TabProfileIcon, TabSavedIcon } from '@/components/verirent/icons';
import { V, VFonts } from '@/constants/veri-theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: V.g700,
        tabBarInactiveTintColor: '#A6B2AC',
        tabBarStyle: { backgroundColor: '#fff', borderTopColor: V.line, height: 78, paddingTop: 9 },
        tabBarLabelStyle: { fontFamily: VFonts.sans600, fontSize: 10 },
      }}>
      <Tabs.Screen
        name="home"
        options={{ title: 'Home', tabBarIcon: ({ color }) => <TabHomeIcon color={color} /> }}
      />
      <Tabs.Screen
        name="explore"
        options={{ title: 'Explore', tabBarIcon: ({ color }) => <TabExploreIcon color={color} /> }}
      />
      <Tabs.Screen
        name="saved"
        options={{ title: 'Saved', tabBarIcon: ({ color }) => <TabSavedIcon color={color} /> }}
      />
      <Tabs.Screen
        name="messages"
        options={{ title: 'Messages', tabBarIcon: ({ color }) => <TabMessagesIcon color={color} /> }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: 'Profile', tabBarIcon: ({ color }) => <TabProfileIcon color={color} /> }}
      />
    </Tabs>
  );
}
