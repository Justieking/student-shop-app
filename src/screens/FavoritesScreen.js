// Профиль и избранное. Список избранного хранится в локальном хранилище;
// внизу показаны «сырые» данные, сохранённые в AsyncStorage для текущего пользователя.
import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { KEYS } from '../storage/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProductImage from '../components/ProductImage';

export default function FavoritesScreen({ navigation }) {
  const { user, favorites, toggleFavorite, theme: t, settings } = useApp();
  const styles = useMemo(() => makeStyles(t), [t]);
  const [raw, setRaw] = useState('');
  const key = KEYS.favorites(user.email);

  const loadRaw = useCallback(() => { AsyncStorage.getItem(key).then((v) => setRaw(v || '[]')); }, [key]);
  useFocusEffect(loadRaw);
  React.useEffect(loadRaw, [favorites, loadRaw]);

  const compact = (() => {
    try { return JSON.stringify(JSON.parse(raw).map(({ id, title, price, addedAt }) => ({ id, title, price, addedAt })), null, 2); }
    catch (e) { return raw; }
  })();

  return (
    <ScrollView style={{ backgroundColor: t.background }} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      <View style={styles.profile}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{user.username[0].toUpperCase()}</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{user.username}</Text>
          <Text style={styles.email}>{user.email}</Text>
          <Text style={styles.grade}>{settings.grade}</Text>
        </View>
      </View>
      <View style={styles.stats}>
        <View style={styles.stat}><Text style={styles.statNum}>{favorites.length}</Text><Text style={styles.statLabel}>в избранном</Text></View>
        <View style={styles.stat}><Text style={styles.statNum}>{favorites.reduce((s, f) => s + f.price, 0).toLocaleString('ru-RU')}</Text><Text style={styles.statLabel}>сумма, {settings.currency}</Text></View>
      </View>

      <Text style={styles.section}>Избранное</Text>
      {favorites.length === 0 && <Text style={styles.empty}>Добавьте товары, нажав ♥ на главном экране</Text>}
      {favorites.map((p) => (
        <TouchableOpacity key={p.id} style={styles.card} onPress={() => navigation.navigate('Detail', p.source === 'api' ? { product: p } : { productId: p.id })}>
          <ProductImage product={p} size={52} radius={12} />
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={styles.title} numberOfLines={1}>{p.title}</Text>
            <Text style={styles.price}>{p.price.toLocaleString('ru-RU')} {p.source === 'api' ? '$' : settings.currency}</Text>
          </View>
          <TouchableOpacity onPress={() => toggleFavorite(p)} hitSlop={10}>
            <Ionicons name="trash-outline" size={22} color={t.danger} />
          </TouchableOpacity>
        </TouchableOpacity>
      ))}

      <View style={styles.storage} testID="storage-panel">
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
          <Ionicons name="server-outline" size={18} color="#A5B4FC" />
          <Text style={styles.storageTitle}> Локальное хранилище (AsyncStorage)</Text>
        </View>
        <Text style={styles.storageKey}>key: {key}</Text>
        <Text style={styles.code}>{compact}</Text>
      </View>
    </ScrollView>
  );
}

const makeStyles = (t) => StyleSheet.create({
  profile: { flexDirection: 'row', alignItems: 'center', backgroundColor: t.card, borderRadius: 18, padding: 16, borderWidth: 1, borderColor: t.border },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: t.primary, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  avatarText: { color: '#fff', fontSize: 26, fontWeight: '800' },
  name: { fontSize: 19, fontWeight: '800', color: t.text },
  email: { color: t.textMuted, marginTop: 2 },
  grade: { color: t.primary, marginTop: 4, fontWeight: '600' },
  stats: { flexDirection: 'row', marginTop: 12 },
  stat: { flex: 1, backgroundColor: t.primarySoft, borderRadius: 14, padding: 12, marginRight: 8 },
  statNum: { fontSize: 20, fontWeight: '800', color: t.primary },
  statLabel: { color: t.textMuted, fontSize: 13 },
  section: { fontSize: 18, fontWeight: '700', color: t.text, marginTop: 18, marginBottom: 10 },
  empty: { color: t.textMuted, marginBottom: 10 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: t.card, borderRadius: 14, padding: 10, marginBottom: 8, borderWidth: 1, borderColor: t.border },
  title: { fontSize: 15, fontWeight: '700', color: t.text },
  price: { color: t.primary, fontWeight: '700', marginTop: 2 },
  storage: { backgroundColor: '#0F172A', borderRadius: 14, padding: 14, marginTop: 16 },
  storageTitle: { color: '#E0E7FF', fontWeight: '700' },
  storageKey: { color: '#FBBF24', fontFamily: 'monospace', fontSize: 12.5, marginBottom: 6 },
  code: { color: '#A7F3D0', fontFamily: 'monospace', fontSize: 11.5, lineHeight: 16 },
});
