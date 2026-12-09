// Экран подробной информации о товаре (локальный каталог или товар из API).
import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { findProduct } from '../data/products';
import { fetchProductById } from '../api/productsApi';
import ProductImage from '../components/ProductImage';

export default function DetailScreen({ route }) {
  const { theme: t, isFavorite, toggleFavorite, settings } = useApp();
  const styles = useMemo(() => makeStyles(t), [t]);
  const { productId, product: passed } = route.params || {};
  const [product, setProduct] = useState(passed || findProduct(productId));
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  // Для товара из API подгружаем актуальные данные
  useEffect(() => {
    if (passed?.apiId) fetchProductById(passed.apiId).then(setProduct).catch(() => {});
  }, [passed]);

  if (!product) return <ActivityIndicator style={{ marginTop: 40 }} />;
  const fav = isFavorite(product.id);

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.hero}>
          <ProductImage product={product} size={200} radius={28} />
          <TouchableOpacity style={styles.favBtn} onPress={() => toggleFavorite(product)} testID="detail-fav">
            <Ionicons name={fav ? 'heart' : 'heart-outline'} size={26} color={fav ? '#EF4444' : t.text} />
          </TouchableOpacity>
        </View>
        <View style={styles.body}>
          <Text style={styles.category}>{product.category}{product.source === 'api' ? ' · из API' : ''}</Text>
          <Text style={styles.title}>{product.title}</Text>
          <View style={styles.row}>
            <View style={styles.pill}><Ionicons name="star" size={14} color="#F59E0B" /><Text style={styles.pillText}> {product.rating}</Text></View>
            <View style={styles.pill}><Ionicons name="pricetag-outline" size={14} color={t.textMuted} /><Text style={styles.pillText}> {product.brand}</Text></View>
            <View style={[styles.pill, { backgroundColor: product.stock > 20 ? '#DCFCE7' : '#FEF3C7' }]}>
              <Text style={[styles.pillText, { color: '#166534' }]}>В наличии: {product.stock}</Text>
            </View>
          </View>
          <Text style={styles.price}>{settings.showPrices ? `${product.price.toLocaleString('ru-RU')} ${product.source === 'api' ? '$' : settings.currency}` : 'Цена скрыта'}</Text>
          <Text style={styles.h2}>Описание</Text>
          <Text style={styles.desc}>{product.description}</Text>
          <Text style={styles.h2}>Характеристики</Text>
          {[
            ['Категория', product.category],
            ['Бренд', product.brand],
            ['Рейтинг', `${product.rating} из 5`],
            ['Артикул', String(product.id).toUpperCase()],
          ].map(([k, v]) => (
            <View key={k} style={styles.specRow}><Text style={styles.specKey}>{k}</Text><Text style={styles.specVal}>{v}</Text></View>
          ))}
        </View>
      </ScrollView>
      <View style={styles.bottom}>
        <View style={styles.qty}>
          <TouchableOpacity onPress={() => setQty(Math.max(1, qty - 1))}><Ionicons name="remove" size={22} color={t.text} /></TouchableOpacity>
          <Text style={styles.qtyText}>{qty}</Text>
          <TouchableOpacity onPress={() => setQty(qty + 1)}><Ionicons name="add" size={22} color={t.text} /></TouchableOpacity>
        </View>
        <TouchableOpacity style={[styles.buy, added && { backgroundColor: t.success }]} onPress={() => setAdded(true)}>
          <Text style={styles.buyText}>{added ? '✓ Добавлено в корзину' : 'В корзину'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const makeStyles = (t) => StyleSheet.create({
  hero: { alignItems: 'center', paddingVertical: 28, backgroundColor: t.card, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  favBtn: { position: 'absolute', right: 20, top: 20, width: 46, height: 46, borderRadius: 23, backgroundColor: t.background, alignItems: 'center', justifyContent: 'center' },
  body: { padding: 20 },
  category: { color: t.primary, fontWeight: '700', textTransform: 'uppercase', fontSize: 12.5, letterSpacing: 0.6 },
  title: { fontSize: 24, fontWeight: '800', color: t.text, marginTop: 6 },
  row: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 },
  pill: { flexDirection: 'row', alignItems: 'center', backgroundColor: t.card, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, marginRight: 8, marginBottom: 6, borderWidth: 1, borderColor: t.border },
  pillText: { color: t.text, fontSize: 13, fontWeight: '600' },
  price: { fontSize: 28, fontWeight: '800', color: t.primary, marginTop: 10 },
  h2: { fontSize: 17, fontWeight: '700', color: t.text, marginTop: 20, marginBottom: 8 },
  desc: { fontSize: 15, lineHeight: 22, color: t.textMuted },
  specRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: t.border },
  specKey: { color: t.textMuted, fontSize: 14.5 },
  specVal: { color: t.text, fontSize: 14.5, fontWeight: '600' },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', padding: 16, backgroundColor: t.card, borderTopWidth: 1, borderTopColor: t.border },
  qty: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: t.border, borderRadius: 14, paddingHorizontal: 12, marginRight: 12 },
  qtyText: { fontSize: 17, fontWeight: '700', marginHorizontal: 14, color: t.text },
  buy: { flex: 1, backgroundColor: t.primary, borderRadius: 14, height: 52, alignItems: 'center', justifyContent: 'center' },
  buyText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
