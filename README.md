# StudyShop 🎓

Мобильное приложение на **React Native (Expo SDK 58)** — магазин товаров для учеников.

## Функции и файлы

| Функция | Файл |
|---|---|
| Регистрация | [`src/screens/SignupScreen.js`](src/screens/SignupScreen.js), логика — [`src/services/auth.js`](src/services/auth.js) |
| Вход | [`src/screens/LoginScreen.js`](src/screens/LoginScreen.js), логика — [`src/services/auth.js`](src/services/auth.js) |
| Главный экран | [`src/screens/HomeScreen.js`](src/screens/HomeScreen.js) |
| Подробный экран | [`src/screens/DetailScreen.js`](src/screens/DetailScreen.js) |
| Локальное хранилище | [`src/storage/storage.js`](src/storage/storage.js) (+ [`StorageScreen.js`](src/screens/StorageScreen.js), [`FavoritesScreen.js`](src/screens/FavoritesScreen.js)) |
| Интеграция с API | [`src/api/productsApi.js`](src/api/productsApi.js), экран — [`src/screens/ApiCatalogScreen.js`](src/screens/ApiCatalogScreen.js) |
| Меню настроек | [`src/screens/SettingsMenuScreen.js`](src/screens/SettingsMenuScreen.js) |
| Экран настроек | [`src/screens/SettingsScreen.js`](src/screens/SettingsScreen.js) |
| Уведомления | [`src/services/notifications.js`](src/services/notifications.js), экран — [`src/screens/NotificationsScreen.js`](src/screens/NotificationsScreen.js) |

Пользовательские истории: [`USER_STORIES.md`](USER_STORIES.md). Скриншоты: [`docs/screenshots`](docs/screenshots), макеты: [`docs/figma`](docs/figma).

## Запуск

```bash
npm install
npx expo start        # Expo Go на телефоне (Android/iOS)
npx expo start --web  # веб-версия
```
