// Экран уведомлений: настройка типов уведомлений, ежедневного напоминания и отправка тестового уведомления.
import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, ScrollView, Switch, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import {
  DEFAULT_NOTIFICATION_SETTINGS, loadNotificationSettings, saveNotificationSettings, sendTestNotification, requestPermission,
} from '../services/notifications';

const HOURS = [8, 15, 18, 20];

export default function NotificationsScreen() {
  const { theme: t } = useApp();
  const styles = useMemo(() => makeStyles(t), [t]);
  const [s, setS] = useState(DEFAULT_NOTIFICATION_SETTINGS);
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  useEffect(() => { loadNotificationSettings().then(setS); }, []);

  const update = async (patch) => {
    const next = { ...s, ...patch };
    setS(next);
    if (patch.enabled) await requestPermission();
    await saveNotificationSettings(next);
    setStatus({ ok: true, text: 'Настройки уведомлений сохранены' });
  };

  const test = async () => {
    setSending(true);
    try {
      await sendTestNotification();
      setStatus({ ok: true, text: `Тестовое уведомление отправлено в ${new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}` });
    } catch (e) {
      setStatus({ ok: false, text: e.message });
    } finally {
      setSending(false);
    }
  };

  const Row = ({ icon, title, hint, field, disabled }) => (
    <View style={[styles.row, disabled && { opacity: 0.45 }]}>
      <Ionicons name={icon} size={22} color={t.primary} style={{ marginRight: 12 }} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        {!!hint && <Text style={styles.hint}>{hint}</Text>}
      </View>
      <Switch value={s[field]} disabled={disabled} onValueChange={(v) => update({ [field]: v })}
        trackColor={{ true: t.primary, false: '#CBD5E1' }} thumbColor="#fff" activeThumbColor="#fff" testID={`notif-${field}`} />
    </View>
  );

  const off = !s.enabled;
  return (
    <ScrollView style={{ backgroundColor: t.background }} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      <View style={styles.master}>
        <Ionicons name={s.enabled ? 'notifications' : 'notifications-off'} size={28} color="#fff" />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.masterTitle}>Push-уведомления</Text>
          <Text style={styles.masterHint}>{s.enabled ? 'Включены' : 'Выключены'}</Text>
        </View>
        <Switch value={s.enabled} onValueChange={(v) => update({ enabled: v })} trackColor={{ true: '#A5B4FC', false: '#94A3B8' }} thumbColor="#fff" activeThumbColor="#fff" testID="notif-enabled" />
      </View>

      <Text style={styles.section}>Что присылать</Text>
      <View style={styles.group}>
        <Row icon="pricetag-outline" title="Скидки и акции" hint="Сезонные распродажи к 1 сентября" field="sales" disabled={off} />
        <Row icon="sparkles-outline" title="Новинки" hint="Новые товары в каталоге" field="newArrivals" disabled={off} />
        <Row icon="cube-outline" title="Статус заказа" field="orderStatus" disabled={off} />
        <Row icon="volume-high-outline" title="Звук" field="sound" disabled={off} />
      </View>

      <Text style={styles.section}>Ежедневное напоминание</Text>
      <View style={styles.group}>
        <Row icon="alarm-outline" title="Напоминать о покупках" field="dailyReminder" disabled={off} />
        <View style={[styles.hours, (off || !s.dailyReminder) && { opacity: 0.45 }]}>
          {HOURS.map((h) => (
            <TouchableOpacity key={h} disabled={off || !s.dailyReminder} onPress={() => update({ reminderHour: h })}
              style={[styles.hour, s.reminderHour === h && styles.hourActive]}>
              <Text style={[styles.hourText, s.reminderHour === h && { color: '#fff' }]}>{`${h}:00`}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.testBtn} onPress={test} disabled={sending} testID="send-test-notification">
        {sending ? <ActivityIndicator color="#fff" /> : (
          <>
            <Ionicons name="paper-plane-outline" size={20} color="#fff" />
            <Text style={styles.testText}>Отправить тестовое уведомление</Text>
          </>
        )}
      </TouchableOpacity>
      {status && (
        <View style={[styles.status, { backgroundColor: status.ok ? '#DCFCE7' : t.dangerSoft }]} testID="notif-status">
          <Ionicons name={status.ok ? 'checkmark-circle' : 'alert-circle'} size={18} color={status.ok ? '#16A34A' : t.danger} />
          <Text style={{ marginLeft: 6, color: status.ok ? '#166534' : t.danger, fontWeight: '600', flex: 1 }}>{status.text}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const makeStyles = (t) => StyleSheet.create({
  master: { flexDirection: 'row', alignItems: 'center', backgroundColor: t.primary, borderRadius: 18, padding: 16 },
  masterTitle: { color: '#fff', fontSize: 17, fontWeight: '800' },
  masterHint: { color: '#E0E7FF', fontSize: 13 },
  section: { fontSize: 13, fontWeight: '700', color: t.textMuted, textTransform: 'uppercase', letterSpacing: 0.6, marginTop: 18, marginBottom: 8, marginLeft: 4 },
  group: { backgroundColor: t.card, borderRadius: 16, borderWidth: 1, borderColor: t.border, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: t.border },
  title: { fontSize: 16, color: t.text, fontWeight: '600' },
  hint: { fontSize: 12.5, color: t.textMuted, marginTop: 2 },
  hours: { flexDirection: 'row', padding: 12, gap: 8 },
  hour: { flex: 1, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: t.border, alignItems: 'center' },
  hourActive: { backgroundColor: t.primary, borderColor: t.primary },
  hourText: { color: t.text, fontWeight: '700' },
  testBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F59E0B', borderRadius: 14, height: 52, marginTop: 20 },
  testText: { color: '#fff', fontWeight: '800', fontSize: 16, marginLeft: 8 },
  status: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, marginTop: 12 },
});
