import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import { MainScreen } from '@/screens/MainScreen';
import { FestivalSelectScreen } from '@/screens/FestivalSelectScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { EventDetailScreen } from '@/screens/EventDetailScreen';
import { MyScheduleScreen } from '@/screens/MyScheduleScreen';

import { COLORS } from '@/constants/theme';
import { RootStackParamList } from '@/types';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator<RootStackParamList>();

const MainStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Main"
      component={MainScreen}
      options={{ title: 'Festival Events' }}
    />
    <Stack.Screen
      name="EventDetail"
      component={EventDetailScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const FestivalStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="FestivalSelect"
      component={FestivalSelectScreen}
      options={{ title: 'Select Festival' }}
    />
  </Stack.Navigator>
);

const ScheduleStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="MySchedule"
      component={MyScheduleScreen}
      options={{ title: 'My Schedule' }}
    />
    <Stack.Screen
      name="EventDetail"
      component={EventDetailScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const SettingsStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Settings"
      component={SettingsScreen}
      options={{ title: 'Settings' }}
    />
  </Stack.Navigator>
);

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textSecondary,
          headerShown: false,
          tabBarStyle: {
            backgroundColor: COLORS.surface,
            borderTopColor: COLORS.border,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={MainStack}
          options={{
            tabBarLabel: 'Events',
            tabBarIcon: ({ color }) => (
              <Text style={{ color, fontSize: 20 }}>🎪</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Festivals"
          component={FestivalStack}
          options={{
            tabBarLabel: 'Festivals',
            tabBarIcon: ({ color }) => (
              <Text style={{ color, fontSize: 20 }}>🎵</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Schedule"
          component={ScheduleStack}
          options={{
            tabBarLabel: 'My Schedule',
            tabBarIcon: ({ color }) => (
              <Text style={{ color, fontSize: 20 }}>⭐</Text>
            ),
          }}
        />
        <Tab.Screen
          name="SettingsTab"
          component={SettingsStack}
          options={{
            tabBarLabel: 'Settings',
            tabBarIcon: ({ color }) => (
              <Text style={{ color, fontSize: 20 }}>⚙️</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};