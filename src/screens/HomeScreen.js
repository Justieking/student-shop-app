// Главный экран: логотип в заголовке, поиск, категории и каталог товаров для учеников.
import React, { useLayoutEffect, useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { PRODUCTS, CATEGORIES } from '../data/products';
import Logo from '../components/Logo';
import ProductImage from '../components/ProductImage';

export default function HomeScreen({ navigation }) {
  const { user, theme: t, isFavorite, toggleFavorite, settings, favorites } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все');
  const styles = useMemo(() => makeStyles(t), [t]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: () => <Logo color={t.primary} />,
      headerTitleAlign: 'left',
      headerRight: () => (
        <View style={styles.headerIcons}>
          <TouchableOpacity onPress={() => navigation.navigate('Favorites')} style={styles.headerBtn} testID="header-favorites">
            <Ionicons name="heart-outline" size={24} color={t.text} />
            {favorites.length > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{favorites.length}</Text></View>}
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('SettingsMenu')} style={styles.headerBtn} testID="header-menu" accessibilityLabel="Меню настроек">
            <Ionicons name="menu" size={28} color={t.text} />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, t, favorites.length, styles]);

  const items = PRODUCTS.filter(
    (p) => (category === 'Все' || p.category === category) && p.title.toLowerCase().includes(query.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Detail', { productId: item.id })} testID={`product-${item.id}`}>
      <ProductImage product={item} size={settings.compactList ? 54 : 72} />
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.cardMeta}>{item.category} · ★ {item.rating}</Text>
        {settings.showPrices && <Text style={styles.price}>{item.price.toLocaleString('ru-RU')} {settings.currency}</Text>}
      </View>
      <View style={styles.cardActions}>
        <TouchableOpacity onPress={() => toggleFavorite(item)} hitSlop={10} testID={`fav-${item.id}`}>
          <Ionicons name={isFavorite(item.id) ? 'heart' : 'heart-outline'} size={22} color={isFavorite(item.id) ? '#EF4444' : t.textMuted} />
        </TouchableOpacity>
        <View style={styles.navIcon} testID={`nav-${item.id}`} accessibilityLabel="Открыть подробности">
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      style={{ backgroundColor: t.background }}
      contentContainerStyle={styles.list}
      data={items}
      keyExtractor={(p) => p.id}
      renderItem={renderItem}
      ListHeaderComponent={
        <View>
          <Text style={styles.hello}>Привет, {user?.username} 👋</Text>
          <Text style={styles.helloSub}>Что нужно к урокам сегодня?</Text>
          <View style={styles.search}>
            <Ionicons name="search" size={20} color={t.textMuted} />
            <TextInput style={styles.searchInput} placeholder="Поиск товаров" placeholderTextColor={t.textMuted} value={query} onChangeText={setQuery} />
          </View>
          <TouchableOpacity style={styles.promo} onPress={() => navigation.navigate('ApiCatalog')} testID="open-api">
            <View style={{ flex: 1 }}>
              <Text style={styles.promoTitle}>Онлайн-каталог</Text>
              <Text style={styles.promoText}>Тысячи товаров из внешнего API</Text>
            </View>
            <Ionicons name="cloud-download-outline" size={34} color="#fff" />
          </TouchableOpacity>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
            {CATEGORIES.map((c) => (
              <TouchableOpacity key={c} onPress={() => setCategory(c)} style={[styles.chip, category === c && styles.chipActive]}>
                <Text style={[styles.chipText, category === c && styles.chipTextActive]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <Text style={styles.section}>Популярное ({items.length})</Text>
        </View>
      }
      ListEmptyComponent={<Text style={styles.empty}>Ничего не найдено</Text>}
    />
  );
}

const makeStyles = (t) => StyleSheet.create({
  headerIcons: { flexDirection: 'row', alignItems: 'center' },
  headerBtn: { marginLeft: 14, padding: 2 },
  badge: { position: 'absolute', right: -6, top: -4, backgroundColor: '#EF4444', borderRadius: 9, minWidth: 18, height: 18, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  list: { padding: 16, paddingBottom: 40 },
  hello: { fontSize: 24, fontWeight: '800', color: t.text },
  helloSub: { fontSize: 15, color: t.textMuted, marginTop: 2, marginBottom: 14 },
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: t.card, borderRadius: 14, paddingHorizontal: 12, height: 46, borderWidth: 1, borderColor: t.border, marginBottom: 14 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 15, color: t.text, outlineStyle: 'none' },
  promo: { flexDirection: 'row', alignItems: 'center', backgroundColor: t.primary, borderRadius: 18, padding: 18, marginBottom: 14 },
  promoTitle: { color: '#fff', fontSize: 18, fontWeight: '800' },
  promoText: { color: '#E0E7FF', fontSize: 13.5, marginTop: 2 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: t.card, marginRight: 8, borderWidth: 1, borderColor: t.border },
  chipActive: { backgroundColor: t.text, borderColor: t.text },
  chipText: { color: t.text, fontWeight: '600' },
  chipTextActive: { color: t.background },
  section: { fontSize: 18, fontWeight: '700', color: t.text, marginBottom: 10 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: t.card, borderRadius: 16, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: t.border },
  cardBody: { flex: 1, marginHorizontal: 12 },
  cardTitle: { fontSize: 15.5, fontWeight: '700', color: t.text },
  cardMeta: { fontSize: 13, color: t.textMuted, marginTop: 3 },
  price: { fontSize: 16, fontWeight: '800', color: t.primary, marginTop: 4 },
  cardActions: { alignItems: 'center', justifyContent: 'space-between', height: 72 },
  navIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: t.primary, alignItems: 'center', justifyContent: 'center' },
  empty: { textAlign: 'center', color: t.textMuted, marginTop: 40 },
});
