// Интеграция с внешним REST API (https://dummyjson.com).
// Данные кешируются в локальном хранилище, чтобы каталог открывался без сети.
import { KEYS, getItem, setItem } from '../storage/storage';

const BASE_URL = 'https://dummyjson.com';
const TIMEOUT_MS = 10000;

async function request(path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${BASE_URL}${path}`, { signal: controller.signal });
    if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
    return await res.json();
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('Превышено время ожидания ответа');
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

function mapProduct(p) {
  return {
    id: `api-${p.id}`,
    apiId: p.id,
    title: p.title,
    description: p.description,
    price: p.price,
    rating: p.rating,
    stock: p.stock,
    brand: p.brand || '—',
    category: p.category,
    image: p.thumbnail,
    discount: p.discountPercentage,
    source: 'api',
  };
}

export async function fetchProducts({ query = '', limit = 20 } = {}) {
  const path = query
    ? `/products/search?q=${encodeURIComponent(query)}&limit=${limit}`
    : `/products?limit=${limit}&select=title,description,price,rating,stock,brand,category,thumbnail,discountPercentage`;
  try {
    const data = await request(path);
    const items = data.products.map(mapProduct);
    if (!query) await setItem(KEYS.API_CACHE, { savedAt: new Date().toISOString(), items });
    return { items, total: data.total, fromCache: false };
  } catch (e) {
    const cache = await getItem(KEYS.API_CACHE, null);
    if (!query && cache) return { items: cache.items, total: cache.items.length, fromCache: true, error: e.message };
    throw e;
  }
}

export async function fetchProductById(apiId) {
  return mapProduct(await request(`/products/${apiId}`));
}
