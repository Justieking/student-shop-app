// Регистрация и вход пользователя. Аккаунты хранятся в локальном хранилище.
import { KEYS, getItem, setItem, removeItem } from '../storage/storage';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Простое хеширование пароля, чтобы не хранить его открытым текстом.
// Для учебного проекта; в реальном приложении аутентификация делается на сервере.
export function hashPassword(password) {
  let h = 5381;
  for (let i = 0; i < password.length; i += 1) {
    h = (h * 33) ^ password.charCodeAt(i);
  }
  return `h${(h >>> 0).toString(16)}`;
}

export function validateSignup({ username, email, password }) {
  const errors = {};
  if (!username || username.trim().length < 3) {
    errors.username = 'Имя пользователя должно содержать минимум 3 символа';
  }
  if (!email || !EMAIL_RE.test(email.trim())) {
    errors.email = 'Введите корректный email';
  }
  if (!password || password.length < 6) {
    errors.password = 'Пароль должен содержать минимум 6 символов';
  } else if (!/\d/.test(password)) {
    errors.password = 'Пароль должен содержать хотя бы одну цифру';
  }
  return errors;
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email || !EMAIL_RE.test(email.trim())) errors.email = 'Введите корректный email';
  if (!password) errors.password = 'Введите пароль';
  return errors;
}

export class AuthError extends Error {
  constructor(message, fieldErrors = {}) {
    super(message);
    this.fieldErrors = fieldErrors;
  }
}

export async function signup({ username, email, password }) {
  const errors = validateSignup({ username, email, password });
  if (Object.keys(errors).length) {
    throw new AuthError('Проверьте правильность заполнения полей', errors);
  }
  const normalizedEmail = email.trim().toLowerCase();
  const users = await getItem(KEYS.USERS, []);
  if (users.some((u) => u.email === normalizedEmail)) {
    throw new AuthError('Пользователь с таким email уже зарегистрирован', {
      email: 'Этот email уже используется',
    });
  }
  const user = {
    id: Date.now().toString(),
    username: username.trim(),
    email: normalizedEmail,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  await setItem(KEYS.USERS, [...users, user]);
  const session = { username: user.username, email: user.email, loggedInAt: new Date().toISOString() };
  await setItem(KEYS.SESSION, session);
  return session;
}

export async function login({ email, password }) {
  const errors = validateLogin({ email, password });
  if (Object.keys(errors).length) {
    throw new AuthError('Заполните email и пароль', errors);
  }
  const users = await getItem(KEYS.USERS, []);
  const user = users.find((u) => u.email === email.trim().toLowerCase());
  if (!user || user.passwordHash !== hashPassword(password)) {
    throw new AuthError('Неверный email или пароль');
  }
  const session = { username: user.username, email: user.email, loggedInAt: new Date().toISOString() };
  await setItem(KEYS.SESSION, session);
  return session;
}

export async function getSession() {
  return getItem(KEYS.SESSION, null);
}

export async function logout() {
  await removeItem(KEYS.SESSION);
}
