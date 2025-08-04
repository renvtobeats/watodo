import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';
import { UserProvider, useUser } from './src/contexts/userContext';
import Onboarding from './src/pages/Onboarding';
import Home from './src/pages/Home';
import Map from './src/pages/Map';
import Feed from './src/pages/Feed';
import Profile from './src/pages/Profile';
import AIAssistant from './src/pages/AIAssistant';
import { colors, typography } from './src/theme/colors';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'Home':
              iconName = focused ? '🏠' : '🏠';
              break;
            case 'Map':
              iconName = focused ? '🗺️' : '🗺️';
              break;
            case 'Feed':
              iconName = focused ? '📱' : '📱';
              break;
            case 'Profile':
              iconName = focused ? '👤' : '👤';
              break;
            default:
              iconName = '📍';
          }

          return <Text style={{ fontSize: size, color }}>{iconName}</Text>;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderTopColor: colors.surface,
          paddingBottom: 10,
          paddingTop: 10,
          height: 80,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={Home}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen 
        name="Map" 
        component={Map}
        options={{ tabBarLabel: 'Map' }}
      />
      <Tab.Screen 
        name="Feed" 
        component={Feed}
        options={{ tabBarLabel: 'Feed' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={Profile}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

const MainApp: React.FC = () => {
  const { user, isLoading } = useUser();
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  if (isLoading) {
    return null; // You could add a loading screen here
  }

  if (!user || !hasCompletedOnboarding) {
    return (
      <Onboarding onComplete={() => setHasCompletedOnboarding(true)} />
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="MainTabs" component={TabNavigator} />
        <Stack.Screen name="AIAssistant" component={AIAssistant} />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <UserProvider>
      <MainApp />
    </UserProvider>
  );
}
