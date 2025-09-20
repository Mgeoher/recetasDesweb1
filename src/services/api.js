const BASE = 'https://www.themealdb.com/api/json/v1/1/';

async function get(path) {
  const res = await fetch(BASE + path);
  if (!res.ok) throw new Error('Error de red');
  return res.json();
}

export const getCategories = () => get('categories.php');
export const getMealsByCategory = (c) => get(`filter.php?c=${encodeURIComponent(c)}`);
export const getMealById = (id) => get(`lookup.php?i=${id}`);
