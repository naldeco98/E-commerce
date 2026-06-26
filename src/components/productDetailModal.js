import { state } from '../state.js';
import { translateCategoryName, formatPrice } from '../utils.js';
import { addToCart } from './cartSidebar.js';

let detailModal = null;

export function initDetailModal() {
  detailModal = new bootstrap.Modal(document.getElementById('productDetailModal'));

  const btnModalAddToCart = document.getElementById('btnModalAddToCart');
  btnModalAddToCart.addEventListener('click', () => {
    if (state.activeProduct) {
      addToCart(state.activeProduct);
      detailModal.hide();
    }
  });
}

export function openProductDetails(product) {
  state.activeProduct = product;
  
  document.getElementById('productDetailTitle').textContent = product.title;
  document.getElementById('productDetailPrice').textContent = `$ ${formatPrice(product.price)}`;
  document.getElementById('productDetailImage').src = product.image;
  document.getElementById('productDetailImage').alt = product.title;
  document.getElementById('productDetailCategory').textContent = translateCategoryName(product.category);
  document.getElementById('productDetailDescription').textContent = product.description;
  
  detailModal.show();
}
