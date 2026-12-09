import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme as t } from '../theme/theme';

export default function FormInput({ label, icon, error, secure, ...props }) {
  const [hidden, setHidden] = useState(true);
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.field, error && styles.fieldError]}>
        <Ionicons name={icon} size={20} color={error ? t.danger : t.textMuted} />
        <TextInput
          style={styles.input}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secure && hidden}
          autoCapitalize="none"
          {...props}
        />
        {secure && (
          <TouchableOpacity onPress={() => setHidden(!hidden)} accessibilityLabel="Показать пароль">
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={20} color={t.textMuted} />
          </TouchableOpacity>
        )}
      </View>
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 14 },
  label: { fontSize: 14, fontWeight: '600', color: t.text, marginBottom: 6 },
  field: {
    flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: t.border,
    borderRadius: 12, paddingHorizontal: 12, height: 50, backgroundColor: '#fff',
  },
  fieldError: { borderColor: t.danger, backgroundColor: '#FFF7F7' },
  input: { flex: 1, marginLeft: 8, fontSize: 16, color: t.text, outlineStyle: 'none' },
  error: { color: t.danger, fontSize: 12.5, marginTop: 4 },
});
