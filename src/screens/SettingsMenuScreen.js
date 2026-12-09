// Меню настроек: открывается по иконке «☰» в заголовке главного экрана.
import React, { useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

export const MENU_ITEMS = [
  { key: 'Favorites', title: 'Профиль и избранное', subtitle: 'Ваши данные и сохранённые товары', icon: 'person-circle-outline', color: '#4F46E5' },
  { key: 'Settings', title: 'Настройки', subtitle: 'Тема, язык, валюта, кеш', icon: 'settings-outline', color: '#0EA5E9' },
  { key: 'Notifications', title: 'Уведомления', subtitle: 'Скидки, новинки, напоминания', icon: 'notifications-outline', color: '#F59E0B' },
  { key: 'ApiCatalog', title: 'Онлайн-каталог (API)', subtitle: 'Товары из dummyjson.com', icon: 'cloud-outline', color: '#10B981' },
  { key: 'Storage', title: 'Данные в хранилище', subtitle: 'Что сохранено на устройстве', icon: 'server-outline', color: '#8B5CF6' },
  { key: 'About', title: 'О приложении', subtitle: 'Версия 1.0.0', icon: 'information-circle-outline', color: '#64748B' },
];

export default function SettingsMenuScreen({ navigation }) {
  const { user, signOut, theme: t } = useApp();
  const styles = useMemo(() => makeStyles(t), [t]);

  const open = (key) => {
    if (key === 'About') {
      const text = 'StudyShop 1.0.0 — магазин товаров для учёбы. React Native + Expo.';
      return Platform.OS === 'web' ? window.alert(text) : Alert.alert('О приложении', text);
    }
    navigation.navigate(key);
  };

  return (
    <ScrollView style={{ backgroundColor: t.background }} contentContainerStyle={{ padding: 16 }}>
      <View style={styles.user}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{user.username[0].toUpperCase()}</Text></View>
        <View>
          <Text style={styles.name}>{user.username}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>
      </View>
      <View style={styles.group}>
        {MENU_ITEMS.map((item, i) => (
          <TouchableOpacity key={item.key} style={[styles.item, i === MENU_ITEMS.length - 1 && { borderBottomWidth: 0 }]} onPress={() => open(item.key)} testID={`menu-${item.key}`}>
            <View style={[styles.iconWrap, { backgroundColor: item.color }]}><Ionicons name={item.icon} size={20} color="#fff" /></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={t.textMuted} />
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.logout} onPress={signOut} testID="logout">
        <Ionicons name="log-out-outline" size={20} color={t.danger} />
        <Text style={styles.logoutText}>Выйти из аккаунта</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const makeStyles = (t) => StyleSheet.create({
  user: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: t.primary, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  avatarText: { color: '#fff', fontSize: 22, fontWeight: '800' },
  name: { fontSize: 18, fontWeight: '800', color: t.text },
  email: { color: t.textMuted },
  group: { backgroundColor: t.card, borderRadius: 18, borderWidth: 1, borderColor: t.border, overflow: 'hidden' },
  item: { flexDirection: 'row', alignItems: 'center', padding: 14, borderBottomWidth: 1, borderBottomColor: t.border },
  iconWrap: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  title: { fontSize: 16, fontWeight: '700', color: t.text },
  subtitle: { fontSize: 13, color: t.textMuted, marginTop: 1 },
  logout: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 18, padding: 14, borderRadius: 14, backgroundColor: t.dangerSoft },
  logoutText: { color: t.danger, fontWeight: '700', fontSize: 16, marginLeft: 8 },
});
