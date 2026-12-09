import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Logo({ size = 'small', color = '#4F46E5', textColor }) {
  const big = size === 'large';
  return (
    <View style={styles.row} accessibilityLabel="Логотип StudyShop">
      <View style={[styles.badge, { backgroundColor: color, width: big ? 64 : 34, height: big ? 64 : 34, borderRadius: big ? 18 : 10 }]}>
        <MaterialCommunityIcons name="school" size={big ? 38 : 20} color="#fff" />
      </View>
      <Text style={[styles.text, { fontSize: big ? 30 : 19, color: textColor || color }]}>
        Study<Text style={{ color: '#F59E0B' }}>Shop</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  badge: { alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  text: { fontWeight: '800', letterSpacing: 0.3 },
});
