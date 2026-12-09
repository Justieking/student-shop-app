// Онлайн-каталог: данные загружаются из внешнего API dummyjson.com.
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { fetchProducts } from '../api/productsApi';
import { useApp } from '../context/AppContext';
import ProductImage from '../components/ProductImage';

export default function ApiCatalogScreen({ navigation }) {
  const { theme: t, isFavorite, toggleFavorite } = useApp();
  const styles = useMemo(() => makeStyles(t), [t]);
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async (q = '') => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchProducts({ query: q });
      setItems(res.items);
      setMeta(res);
    } catch (e) {
      setError(e.message || 'Не удалось загрузить данные');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <View style={styles.top}>
        <View style={styles.search}>
          <Ionicons name="search" size={20} color={t.textMuted} />
          <TextInput style={styles.input} placeholder="Поиск в API (например, phone)" placeholderTextColor={t.textMuted}
            value={query} onChangeText={setQuery} onSubmitEditing={() => load(query)} returnKeyType="search" />
        </View>
        {meta && !loading && (
          <View style={styles.status}>
            <Ionicons name={meta.fromCache ? 'cloud-offline-outline' : 'cloud-done-outline'} size={16} color={meta.fromCache ? '#D97706' : t.success} />
            <Text style={styles.statusText}>
              {meta.fromCache ? 'Нет сети — показаны данные из кеша' : `GET dummyjson.com/products · 200 OK · ${items.length} из ${meta.total}`}
            </Text>
          </View>
        )}
      </View>
      {loading && <ActivityIndicator size="large" color={t.primary} style={{ marginTop: 40 }} />}
      {!!error && !loading && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity onPress={() => load(query)} style={styles.retry}><Text style={{ color: '#fff', fontWeight: '700' }}>Повторить</Text></TouchableOpacity>
        </View>
      )}
      {!loading && !error && (
        <FlatList
          data={items}
          keyExtractor={(p) => p.id}
          numColumns={2}
          columnWrapperStyle={{ gap: 10 }}
          contentContainerStyle={{ padding: 16, paddingTop: 4 }}
          refreshControl={<RefreshControl refreshing={false} onRefresh={() => load(query)} />}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Detail', { product: item })}>
              <ProductImage product={item} size={130} radius={12} />
              <TouchableOpacity style={styles.fav} onPress={() => toggleFavorite(item)}>
                <Ionicons name={isFavorite(item.id) ? 'heart' : 'heart-outline'} size={18} color={isFavorite(item.id) ? '#EF4444' : '#374151'} />
              </TouchableOpacity>
              <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.meta}>{item.category} · ★ {item.rating}</Text>
              <Text style={styles.price}>${item.price}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const makeStyles = (t) => StyleSheet.create({
  top: { padding: 16, paddingBottom: 8 },
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: t.card, borderRadius: 14, paddingHorizontal: 12, height: 46, borderWidth: 1, borderColor: t.border },
  input: { flex: 1, marginLeft: 8, fontSize: 15, color: t.text, outlineStyle: 'none' },
  status: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  statusText: { marginLeft: 6, color: t.textMuted, fontSize: 12.5 },
  card: { flex: 1, backgroundColor: t.card, borderRadius: 16, padding: 10, marginBottom: 10, borderWidth: 1, borderColor: t.border, alignItems: 'center' },
  fav: { position: 'absolute', right: 8, top: 8, backgroundColor: '#fff', borderRadius: 14, padding: 4 },
  title: { fontWeight: '700', color: t.text, fontSize: 14, marginTop: 8, alignSelf: 'stretch' },
  meta: { color: t.textMuted, fontSize: 12, marginTop: 2, alignSelf: 'stretch' },
  price: { color: t.primary, fontWeight: '800', fontSize: 16, marginTop: 4, alignSelf: 'stretch' },
  errorBox: { margin: 16, padding: 16, backgroundColor: t.dangerSoft, borderRadius: 14, alignItems: 'center' },
  errorText: { color: t.danger, fontWeight: '600', marginBottom: 10, textAlign: 'center' },
  retry: { backgroundColor: t.danger, paddingHorizontal: 18, paddingVertical: 8, borderRadius: 10 },
});
