// Экран настроек: тема, отображение цен, компактный список, язык, валюта, класс, очистка кеша.
import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Switch, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp, DEFAULT_SETTINGS } from '../context/AppContext';
import { clearCache } from '../storage/storage';

const OPTIONS = {
  language: ['Русский', 'English', 'Қазақша'],
  currency: ['₽', '₸', '$', '€'],
  grade: ['5 класс', '6 класс', '7 класс', '8 класс', '9 класс', '10 класс', '11 класс'],
};

export default function SettingsScreen() {
  const { settings, updateSettings, theme: t } = useApp();
  const styles = useMemo(() => makeStyles(t), [t]);
  const [note, setNote] = useState('');

  const cycle = (field) => {
    const list = OPTIONS[field];
    updateSettings({ [field]: list[(list.indexOf(settings[field]) + 1) % list.length] });
  };

  const SwitchRow = ({ icon, title, field, hint }) => (
    <View style={styles.row}>
      <Ionicons name={icon} size={22} color={t.primary} style={styles.icon} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        {!!hint && <Text style={styles.hint}>{hint}</Text>}
      </View>
      <Switch value={settings[field]} onValueChange={(v) => updateSettings({ [field]: v })}
        trackColor={{ true: t.primary, false: '#CBD5E1' }} thumbColor="#fff" activeThumbColor="#fff" testID={`switch-${field}`} />
    </View>
  );

  const SelectRow = ({ icon, title, field }) => (
    <TouchableOpacity style={styles.row} onPress={() => cycle(field)} testID={`select-${field}`}>
      <Ionicons name={icon} size={22} color={t.primary} style={styles.icon} />
      <Text style={[styles.title, { flex: 1 }]}>{title}</Text>
      <Text style={styles.value}>{settings[field]}</Text>
      <Ionicons name="chevron-forward" size={18} color={t.textMuted} />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={{ backgroundColor: t.background }} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      <Text style={styles.section}>Внешний вид</Text>
      <View style={styles.group}>
        <SwitchRow icon="moon-outline" title="Тёмная тема" field="darkMode" hint="Меньше нагрузки на глаза вечером" />
        <SwitchRow icon="pricetags-outline" title="Показывать цены" field="showPrices" />
        <SwitchRow icon="list-outline" title="Компактный список" field="compactList" />
      </View>

      <Text style={styles.section}>Регион и профиль</Text>
      <View style={styles.group}>
        <SelectRow icon="language-outline" title="Язык" field="language" />
        <SelectRow icon="cash-outline" title="Валюта" field="currency" />
        <SelectRow icon="school-outline" title="Класс" field="grade" />
      </View>

      <Text style={styles.section}>Данные</Text>
      <View style={styles.group}>
        <TouchableOpacity style={styles.row} onPress={async () => { await clearCache(); setNote('Кеш онлайн-каталога очищен'); }}>
          <Ionicons name="trash-bin-outline" size={22} color={t.danger} style={styles.icon} />
          <Text style={[styles.title, { color: t.danger, flex: 1 }]}>Очистить кеш каталога</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row} onPress={() => { updateSettings(DEFAULT_SETTINGS); setNote('Настройки сброшены'); }}>
          <Ionicons name="refresh-outline" size={22} color={t.textMuted} style={styles.icon} />
          <Text style={[styles.title, { flex: 1 }]}>Сбросить настройки</Text>
        </TouchableOpacity>
      </View>
      {!!note && <Text style={styles.note}>✓ {note}</Text>}
      <Text style={styles.footer}>Настройки сохраняются в локальном хранилище · StudyShop 1.0.0</Text>
    </ScrollView>
  );
}

const makeStyles = (t) => StyleSheet.create({
  section: { fontSize: 13, fontWeight: '700', color: t.textMuted, textTransform: 'uppercase', letterSpacing: 0.6, marginTop: 14, marginBottom: 8, marginLeft: 4 },
  group: { backgroundColor: t.card, borderRadius: 16, borderWidth: 1, borderColor: t.border, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: t.border },
  icon: { marginRight: 12 },
  title: { fontSize: 16, color: t.text, fontWeight: '600' },
  hint: { fontSize: 12.5, color: t.textMuted, marginTop: 2 },
  value: { color: t.textMuted, marginRight: 6, fontSize: 15 },
  note: { color: t.success, marginTop: 12, fontWeight: '600', textAlign: 'center' },
  footer: { color: t.textMuted, fontSize: 12.5, textAlign: 'center', marginTop: 20 },
});
