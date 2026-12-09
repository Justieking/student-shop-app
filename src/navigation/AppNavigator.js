import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ApiCatalogScreen from '../screens/ApiCatalogScreen';
import SettingsMenuScreen from '../screens/SettingsMenuScreen';
import SettingsScreen from '../screens/SettingsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import StorageScreen from '../screens/StorageScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { ready, user, theme: t } = useApp();
  if (!ready) {
    return <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator size="large" /></View>;
  }
  const base = t.dark ? DarkTheme : DefaultTheme;
  const navTheme = { ...base, colors: { ...base.colors, primary: t.primary, background: t.background, card: t.card, text: t.text, border: t.border } };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerTintColor: t.text, headerShadowVisible: false, headerBackTitle: 'Назад' }}>
        {user ? (
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'О товаре' }} />
            <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Профиль и избранное' }} />
            <Stack.Screen name="ApiCatalog" component={ApiCatalogScreen} options={{ title: 'Онлайн-каталог' }} />
            <Stack.Screen name="SettingsMenu" component={SettingsMenuScreen} options={{ title: 'Меню' }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Настройки' }} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ title: 'Уведомления' }} />
            <Stack.Screen name="Storage" component={StorageScreen} options={{ title: 'Данные в хранилище' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
