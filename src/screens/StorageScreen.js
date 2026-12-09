// Экран «Данные в хранилище»: все записи приложения, сохранённые в AsyncStorage.
import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { getAllAppData } from '../storage/storage';
import { useApp } from '../context/AppContext';

function pretty(key, value) {
  try {
    let data = JSON.parse(value);
    if (key.endsWith('apiProductsCache')) data = { savedAt: data.savedAt, items: `[${data.items.length} товаров]` };
    if (Array.isArray(data) && key.includes('favorites')) data = data.map(({ id, title, price }) => ({ id, title, price }));
    return JSON.stringify(data, null, 2);
  } catch (e) {
    return value;
  }
}

export default function StorageScreen() {
  const { theme: t } = useApp();
  const [rows, setRows] = useState([]);
  const load = useCallback(() => { getAllAppData().then(setRows); }, []);
  useFocusEffect(load);

  return (
    <ScrollView style={{ backgroundColor: t.background }} contentContainerStyle={{ padding: 16 }}>
      <View style={styles.head}>
        <Text style={[styles.info, { color: t.textMuted }]}>Записей в AsyncStorage: {rows.length}</Text>
        <TouchableOpacity onPress={load} style={styles.refresh}><Ionicons name="refresh" size={18} color={t.primary} /></TouchableOpacity>
      </View>
      {rows.map(({ key, value }) => (
        <View key={key} style={styles.item} testID="storage-row">
          <Text style={styles.key}>{key}</Text>
          <Text style={styles.value}>{pretty(key, value)}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  info: { fontSize: 14 },
  refresh: { padding: 6 },
  item: { backgroundColor: '#0F172A', borderRadius: 12, padding: 12, marginBottom: 10 },
  key: { color: '#FBBF24', fontFamily: 'monospace', fontWeight: '700', marginBottom: 6, fontSize: 12.5 },
  value: { color: '#A7F3D0', fontFamily: 'monospace', fontSize: 11.5, lineHeight: 16 },
});
