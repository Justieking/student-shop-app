// Экран входа: email, пароль, кнопка «Войти» и ссылка на регистрацию.
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Logo from '../components/Logo';
import FormInput from '../components/FormInput';
import { login } from '../services/auth';
import { useApp } from '../context/AppContext';
import { authStyles as styles } from './SignupScreen';
import { lightTheme as t } from '../theme/theme';

export default function LoginScreen({ navigation }) {
  const { signIn } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    setLoading(true);
    setMessage('');
    setErrors({});
    try {
      const session = await login({ email, password });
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
        <Text style={styles.title}>С возвращением!</Text>
        <Text style={styles.subtitle}>Войдите, чтобы продолжить покупки</Text>

        {!!message && (
          <View style={styles.alert} testID="login-error">
            <Ionicons name="alert-circle" size={20} color={t.danger} />
            <Text style={styles.alertText}>{message}</Text>
          </View>
        )}

        <FormInput label="Электронная почта" icon="mail-outline" placeholder="student@mail.ru" keyboardType="email-address"
          value={email} onChangeText={(v) => { setEmail(v); setMessage(''); }} error={errors.email} testID="login-email" />
        <FormInput label="Пароль" icon="lock-closed-outline" placeholder="Ваш пароль" secure
          value={password} onChangeText={(v) => { setPassword(v); setMessage(''); }} error={errors.password} testID="login-password" />

        <TouchableOpacity style={styles.button} onPress={onSubmit} disabled={loading} testID="login-button">
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Войти</Text>}
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Нет аккаунта? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')} testID="go-signup">
            <Text style={styles.link}>Зарегистрироваться</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
