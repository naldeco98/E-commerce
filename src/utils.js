export function translateCategoryName(category) {
  const translations = {
    "electronics": "Electrónica",
    "jewelery": "Joyería",
    "men's clothing": "Ropa de Hombre",
    "women's clothing": "Ropa de Mujer"
  };
  return translations[category] || category;
}

export function formatPrice(price) {
  return price.toLocaleString('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

export function matchesCategoryFilter(productCategory, filterId) {
  if (filterId === 'all') return true;
  if (filterId === 'electronics' && productCategory === 'electronics') return true;
  if (filterId === 'clothing' && (productCategory === "men's clothing" || productCategory === "women's clothing")) return true;
  return false;
}
