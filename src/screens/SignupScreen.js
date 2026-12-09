// Экран регистрации: имя пользователя, email, пароль, кнопка «Зарегистрироваться» и ссылка на вход.
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Logo from '../components/Logo';
import FormInput from '../components/FormInput';
import { signup } from '../services/auth';
import { useApp } from '../context/AppContext';
import { lightTheme as t } from '../theme/theme';

export default function SignupScreen({ navigation }) {
  const { signIn } = useApp();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const change = (field) => (value) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
    setMessage('');
  };

  const onSubmit = async () => {
    setLoading(true);
    setMessage('');
    try {
      const session = await signup(form);
      await signIn(session);
    } catch (e) {
      setErrors(e.fieldErrors || {});
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.logo}><Logo size="large" /></View>
        <Text style={styles.title}>Создать аккаунт</Text>
        <Text style={styles.subtitle}>Всё для учёбы — в одном приложении</Text>

        {!!message && (
          <View style={styles.alert} testID="signup-error">
            <Ionicons name="alert-circle" size={20} color={t.danger} />
            <Text style={styles.alertText}>{message}</Text>
          </View>
        )}

        <FormInput label="Имя пользователя" icon="person-outline" placeholder="Например, alex_2009"
          value={form.username} onChangeText={change('username')} error={errors.username} testID="signup-username" />
        <FormInput label="Электронная почта" icon="mail-outline" placeholder="student@mail.ru" keyboardType="email-address"
          value={form.email} onChangeText={change('email')} error={errors.email} testID="signup-email" />
        <FormInput label="Пароль" icon="lock-closed-outline" placeholder="Минимум 6 символов и цифра" secure
          value={form.password} onChangeText={change('password')} error={errors.password} testID="signup-password" />

        <TouchableOpacity style={styles.button} onPress={onSubmit} disabled={loading} testID="signup-button">
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Зарегистрироваться</Text>}
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Уже есть аккаунт? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')} testID="go-login">
            <Text style={styles.link}>Войти</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export const authStyles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, paddingTop: 48, backgroundColor: t.background },
  logo: { alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 26, fontWeight: '800', color: t.text, textAlign: 'center' },
  subtitle: { fontSize: 15, color: t.textMuted, textAlign: 'center', marginTop: 6, marginBottom: 24 },
  alert: { flexDirection: 'row', alignItems: 'center', backgroundColor: t.dangerSoft, borderRadius: 12, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: '#FCA5A5' },
  alertText: { color: t.danger, marginLeft: 8, flex: 1, fontWeight: '600' },
  button: { backgroundColor: t.primary, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 22 },
  footerText: { color: t.textMuted, fontSize: 15 },
  link: { color: t.primary, fontSize: 15, fontWeight: '700' },
});
const styles = authStyles;
