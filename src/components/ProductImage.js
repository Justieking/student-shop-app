import React from 'react';
import { Image, Text, View } from 'react-native';

// Картинка товара: эмодзи для локального каталога или изображение из API.
export default function ProductImage({ product, size = 72, radius = 14 }) {
  if (product.image) {
    return <Image source={{ uri: product.image }} style={{ width: size, height: size, borderRadius: radius, backgroundColor: '#F3F4F6' }} />;
  }
  return (
    <View style={{ width: size, height: size, borderRadius: radius, backgroundColor: product.color || '#EEF2FF', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: size * 0.5 }}>{product.emoji || '📦'}</Text>
    </View>
  );
}
