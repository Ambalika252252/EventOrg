import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { MD3DarkTheme, MD3LightTheme, PaperProvider } from 'react-native-paper';
// import SplashScreen from 'react-native-splash-screen';
import { StyleSheet } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';


// Contexts & Hooks
import { AuthProvider, useAuth } from './contexts/auth-context';
import { useColorScheme } from './hooks/use-color-scheme';

// Screens
import LoginScreen from './app/(auth)/login';
import SignupScreen from './app/(auth)/signup';
import EventsScreen from './app/(tabs)/events';
import HomeScreen from './app/(tabs)/index';
import ProfileScreen from './app/(tabs)/profile';
import ModalScreen from './app/modal';
import UpcomingEventDetail from './app/pages/upcomingEventDetail';

import { View, Text } from 'react-native';
// Components
import { FloatingTabBar } from './components/floating-tab-bar';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const AuthStack = createNativeStackNavigator();

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function TabNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen
        name="index"
        component={HomeScreen}
        options={{ title: 'Home' }}
      />
      <Tab.Screen
        name="events"
        component={EventsScreen}
        options={{ title: 'Events' }}
      />
      <Tab.Screen
        name="profile"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

function AuthNavigator() {
  return (
    <AuthStack.Navigator
      initialRouteName="login"
      screenOptions={{ headerShown: false }}
    >
      <AuthStack.Screen name="login" component={LoginScreen} />
      <AuthStack.Screen name="signup" component={SignupScreen} />
    </AuthStack.Navigator>
  );
}

function RootNavigator() {
  const { user, isLoading } = useAuth();

  // useEffect(() => {
  //   if (!isLoading) {
  //     SplashScreen.hide();
  //   }
  // }, [isLoading]);

  if (isLoading) {
    return null;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <Stack.Group>
          <Stack.Screen name="main" component={TabNavigator} />
          <Stack.Screen
            name="UpcomingEventDetail"
            component={UpcomingEventDetail}
            options={{ headerShown: false, title: 'My Tickets' }}
          />
        </Stack.Group>
      ) : (
        <Stack.Screen name="auth" component={AuthNavigator} />
      )}
      <Stack.Group screenOptions={{ presentation: 'modal' }}>
        <Stack.Screen name="modal" component={ModalScreen} />
      </Stack.Group>
    </Stack.Navigator>
  );
}

function AppContent() {
  const colorScheme = useColorScheme();
  const paperTheme = colorScheme === 'dark' ? MD3DarkTheme : MD3LightTheme;

  return (
    <PaperProvider theme={paperTheme}>
      <AuthProvider>
        <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </AuthProvider>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
