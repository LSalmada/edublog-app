import { DarkTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import { AuthProvider } from '@/auth/AuthContext';
import { Colors } from '@/constants/colors';
import { Home } from '@/pages/Home';
import { PostDetails } from '@/pages/PostDetails';
import { TeacherLogin } from '@/pages/TeacherLogin';
import { TeacherEditor } from '@/pages/TeacherEditor';
import { TeacherManagement } from '@/pages/TeacherManagement';
import { TeacherPostEditor } from '@/pages/TeacherPostEditor';
import { TeacherPostCreate } from '@/pages/TeacherPostCreate';
import { TeacherPostManagement } from '@/pages/TeacherPostManagement';
import { StudentEditor } from '@/pages/StudentEditor';
import { StudentManagement } from '@/pages/StudentManagement';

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
    <AuthProvider>
      <NavigationContainer theme={navigationTheme}>
        <StatusBar style="light" />
        <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
          <Stack.Screen component={Home} name="Home" />
          <Stack.Screen component={PostDetails} name="PostDetails" />
          <Stack.Screen component={TeacherLogin} name="TeacherLogin" />
          <Stack.Screen component={TeacherPostManagement} name="TeacherPostManagement" />
          <Stack.Screen component={TeacherPostEditor} name="TeacherPostEditor" />
          <Stack.Screen component={TeacherPostCreate} name="TeacherPostCreate" />
          <Stack.Screen component={TeacherManagement} name="TeacherManagement" />
          <Stack.Screen component={TeacherEditor} name="TeacherEditor" />
          <Stack.Screen component={StudentManagement} name="StudentManagement" />
          <Stack.Screen component={StudentEditor} name="StudentEditor" />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}
