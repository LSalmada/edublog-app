import { DarkTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import { Colors } from '@/constants/colors';
import { Home } from '@/pages/Home';
import { PostDetails } from '@/pages/PostDetails';

import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: Colors.app.background,
    border: Colors.app.surface,
    card: Colors.app.background,
    notification: Colors.app.primary,
    primary: Colors.app.primary,
    text: Colors.app.heading,
  },
};

export function RootNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <StatusBar style="light" />
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen component={Home} name="Home" />
        <Stack.Screen component={PostDetails} name="PostDetails" />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
