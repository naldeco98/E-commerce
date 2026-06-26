import { LOCAL_STORAGE_KEY } from './config.js';

export const state = {
  allProducts: [],
  cart: [],
  selectedCategory: 'all',
  searchQuery: '',
  activeProduct: null
};

export function loadCartFromStorage() {
  const storedCart = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (storedCart) {
    try {
      state.cart = JSON.parse(storedCart);
    } catch (e) {
      console.error('Error parsing cart from storage:', e);
      state.cart = [];
    }
  }
}

export function saveCartToStorage() {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state.cart));
}
