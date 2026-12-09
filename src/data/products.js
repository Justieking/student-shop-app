// Каталог товаров для учеников, отображаемый на главном экране.
export const CATEGORIES = ['Все', 'Тетради', 'Письмо', 'Рюкзаки', 'Техника', 'Книги'];

export const PRODUCTS = [
  { id: 'p1', title: 'Тетрадь в клетку, 96 л.', category: 'Тетради', price: 189, rating: 4.8, stock: 120, emoji: '📓', color: '#DBEAFE', brand: 'Hatber', description: 'Тетрадь формата A5 в клетку, 96 листов, плотная обложка из картона, бумага 65 г/м². Подходит для математики и конспектов.' },
  { id: 'p2', title: 'Набор гелевых ручек, 12 цв.', category: 'Письмо', price: 349, rating: 4.6, stock: 64, emoji: '🖊️', color: '#FCE7F3', brand: 'Erich Krause', description: 'Яркие гелевые ручки с толщиной линии 0,5 мм. Удобный резиновый грип, быстро сохнущие чернила.' },
  { id: 'p3', title: 'Школьный рюкзак Ortho', category: 'Рюкзаки', price: 4590, rating: 4.9, stock: 15, emoji: '🎒', color: '#DCFCE7', brand: 'Grizzly', description: 'Анатомическая спинка, светоотражающие элементы, отделение для ноутбука до 14". Объём 20 л, вес 0,9 кг.' },
  { id: 'p4', title: 'Научный калькулятор', category: 'Техника', price: 1290, rating: 4.7, stock: 32, emoji: '🧮', color: '#FEF3C7', brand: 'Casio', description: '240 функций, двухстрочный дисплей, работа от батарейки. Разрешён на экзаменах ОГЭ и ЕГЭ.' },
  { id: 'p5', title: 'Набор цветных карандашей, 24 шт.', category: 'Письмо', price: 520, rating: 4.5, stock: 80, emoji: '✏️', color: '#EDE9FE', brand: 'Faber-Castell', description: 'Мягкий грифель, яркие цвета, трёхгранная форма корпуса для правильного захвата.' },
  { id: 'p6', title: 'Англо-русский словарь', category: 'Книги', price: 690, rating: 4.4, stock: 22, emoji: '📘', color: '#E0F2FE', brand: 'Эксмо', description: '30 000 слов и выражений, транскрипция, грамматические таблицы. Для школьников 5–11 классов.' },
  { id: 'p7', title: 'Беспроводные наушники', category: 'Техника', price: 2490, rating: 4.3, stock: 18, emoji: '🎧', color: '#F3F4F6', brand: 'JBL', description: 'Bluetooth 5.3, до 30 часов работы, микрофон для онлайн-уроков, шумоподавление.' },
  { id: 'p8', title: 'Пенал-тубус', category: 'Рюкзаки', price: 450, rating: 4.6, stock: 40, emoji: '👝', color: '#FFE4E6', brand: 'Berlingo', description: 'Вместительный пенал на молнии из водоотталкивающей ткани, 2 отделения.' },
];

export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
