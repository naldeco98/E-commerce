import { state, saveCartToStorage } from '../state.js';
import { formatPrice } from '../utils.js';

let cartOffcanvas = null;

export function initCartSidebar() {
  cartOffcanvas = new bootstrap.Offcanvas(document.getElementById('cartSidebar'));

  const btnCheckout = document.getElementById('btnCheckout');
  btnCheckout.addEventListener('click', () => {
    checkout();
  });

  const btnClearCart = document.getElementById('btnClearCart');
  btnClearCart.addEventListener('click', () => {
    confirmClearCart();
  });
}

export function addToCart(product) {
  const existingItem = state.cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCartToStorage();
  renderCart();

  const badge = document.getElementById('cartBadge');
  badge.classList.add('badge-pop');
  setTimeout(() => badge.classList.remove('badge-pop'), 200);

  Swal.fire({
    toast: true,
    position: 'top-end',
    icon: 'success',
    title: 'Producto agregado al carrito',
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true
  });
}

export function updateQuantity(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  
  if (item.quantity < 1) {
    item.quantity = 1;
  }

  saveCartToStorage();
  renderCart();
}

export function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  saveCartToStorage();
  renderCart();

  Swal.fire({
    toast: true,
    position: 'top-end',
    icon: 'info',
    title: 'Producto eliminado del carrito',
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true
  });
}

export function confirmClearCart() {
  Swal.fire({
    title: '¿Estás seguro?',
    text: "Esta acción vaciará por completo tu carrito de compras.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Sí, vaciar',
    cancelButtonText: 'Cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
      clearCart();
      Swal.fire({
        icon: 'success',
        title: 'Carrito vaciado',
        text: 'Todos los productos han sido removidos del carrito.',
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
}

export function clearCart() {
  state.cart = [];
  saveCartToStorage();
  renderCart();
}

export function checkout() {
  if (state.cart.length === 0) return;

  Swal.fire({
    title: '¡Compra finalizada!',
    text: 'Tu pedido se ha procesado con éxito. Gracias por comprar en FAKE-SHOP.',
    icon: 'success',
    confirmButtonText: 'Excelente'
  }).then(() => {
    clearCart();
    cartOffcanvas.hide();
  });
}

export function renderCart() {
  const cartItemsList = document.getElementById('cartItemsList');
  const cartBadge = document.getElementById('cartBadge');
  const cartTotalSum = document.getElementById('cartTotalSum');
  const btnCheckout = document.getElementById('btnCheckout');
  const btnClearCart = document.getElementById('btnClearCart');

  let totalItemsCount = 0;
  let totalPriceSum = 0;

  if (state.cart.length === 0) {
    cartItemsList.innerHTML = `
      <div class="text-center text-muted py-5" id="emptyCartMessage">
        <i class="bi bi-cart-x fs-1"></i>
        <p class="mt-2">El carrito está vacío</p>
      </div>
    `;
    
    cartBadge.textContent = '0';
    cartTotalSum.textContent = '$ 0,00';
    
    btnCheckout.setAttribute('disabled', 'true');
    btnClearCart.setAttribute('disabled', 'true');
    return;
  }

  btnCheckout.removeAttribute('disabled');
  btnClearCart.removeAttribute('disabled');

  cartItemsList.innerHTML = '';
  
  state.cart.forEach(item => {
    const itemSubtotal = item.price * item.quantity;
    totalItemsCount += item.quantity;
    totalPriceSum += itemSubtotal;

    const itemCard = document.createElement('div');
    itemCard.className = 'card cart-item-card p-3 mb-3';
    itemCard.innerHTML = `
      <div class="d-flex gap-3">
        <div class="cart-item-img-container flex-shrink-0">
          <img src="${item.image}" alt="${item.title}" class="cart-item-img">
        </div>
        
        <div class="flex-grow-1 d-flex flex-column justify-content-between">
          <div>
            <h6 class="fw-semibold text-dark text-truncate-2 mb-1" style="max-height: 38px; overflow: hidden; font-size: 0.9rem;">
              ${item.title}
            </h6>
          </div>
          
          <div class="d-flex align-items-center justify-content-between mt-2 flex-wrap gap-2">
            <div class="d-flex align-items-center border rounded bg-light" style="padding: 2px;">
              <button class="btn btn-sm btn-link p-0 px-2 text-decoration-none btn-qty-minus" data-id="${item.id}" ${item.quantity <= 1 ? 'disabled' : ''}>
                <i class="bi bi-dash-lg text-primary fw-bold" style="font-size: 0.8rem;"></i>
              </button>
              <input type="text" class="cart-qty-input fs-7" value="${item.quantity}">
              <button class="btn btn-sm btn-link p-0 px-2 text-decoration-none btn-qty-plus" data-id="${item.id}">
                <i class="bi bi-plus-lg text-primary fw-bold" style="font-size: 0.8rem;"></i>
              </button>
            </div>

            <button class="btn btn-sm btn-outline-danger btn-delete-item border-0" data-id="${item.id}">
              <i class="bi bi-trash3"></i>
            </button>
          </div>
          
          <div class="d-flex justify-content-end mt-2">
            <span class="fs-7 text-muted me-1">Total:</span>
            <span class="fs-7 fw-bold text-dark">$ ${formatPrice(itemSubtotal)}</span>
          </div>
        </div>
      </div>
    `;

    itemCard.querySelector('.btn-qty-minus').addEventListener('click', () => {
      updateQuantity(item.id, -1);
    });

    itemCard.querySelector('.btn-qty-plus').addEventListener('click', () => {
      updateQuantity(item.id, 1);
    });

    itemCard.querySelector('.btn-delete-item').addEventListener('click', () => {
      removeFromCart(item.id);
    });

    cartItemsList.appendChild(itemCard);
  });

  cartBadge.textContent = totalItemsCount.toString();
  cartTotalSum.textContent = `$ ${formatPrice(totalPriceSum)}`;
}
