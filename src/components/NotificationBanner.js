import React, { useEffect, useRef, useState } from 'react';
import { Animated, Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { subscribeInApp } from '../services/notifications';
import Logo from './Logo';

// Баннер уведомления в стиле системного push-уведомления.
export default function NotificationBanner() {
  const [item, setItem] = useState(null);
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => subscribeInApp((n) => {
    setItem(n);
    Animated.spring(anim, { toValue: 1, useNativeDriver: true }).start();
    setTimeout(() => Animated.timing(anim, { toValue: 0, duration: 250, useNativeDriver: true }).start(() => setItem(null)), 8000);
  }), [anim]);

  if (!item) return null;
  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [-140, 0] });
  return (
    <Animated.View style={[styles.banner, { transform: [{ translateY }] }]} testID="notification-banner">
      <TouchableOpacity activeOpacity={0.9} onPress={() => setItem(null)}>
        <View style={styles.head}>
          <Logo color="#4F46E5" textColor="#111827" />
          <Text style={styles.time}>сейчас</Text>
        </View>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.body}>{item.body}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    position: 'absolute', top: 10, left: 10, right: 10, zIndex: 1000,
    backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 18, padding: 14,
    shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 12,
  },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, transform: [{ scale: 0.85 }], transformOrigin: 'left' },
  time: { color: '#6B7280', fontSize: 13 },
  title: { fontWeight: '700', fontSize: 15.5, color: '#111827', marginBottom: 2 },
  body: { fontSize: 14, color: '#374151', lineHeight: 19 },
});
