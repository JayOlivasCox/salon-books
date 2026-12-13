import { Tabs } from 'expo-router/js-tabs';

import { Icon } from '@/components/icon';
import { C } from '@/lib/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: C.toner,
        tabBarInactiveTintColor: C.inkFaint,
        tabBarStyle: { backgroundColor: C.surface, borderTopColor: C.line },
        sceneStyle: { backgroundColor: C.bg },
      }}>
      <Tabs.Screen name="index" options={{
        title: 'Today',
        tabBarIcon: ({ color }) => <Icon name="scissors" size={24} tintColor={color} />,
      }} />
      <Tabs.Screen name="expenses" options={{
        title: 'Expenses',
        tabBarIcon: ({ color }) => <Icon name="receipt" size={24} tintColor={color} />,
      }} />
      <Tabs.Screen name="reports" options={{
        title: 'Reports',
        tabBarIcon: ({ color }) => <Icon name="chart.bar" size={24} tintColor={color} />,
      }} />
      <Tabs.Screen name="settings" options={{
        title: 'Settings',
        tabBarIcon: ({ color }) => <Icon name="gearshape" size={24} tintColor={color} />,
      }} />
    </Tabs>
  );
}
