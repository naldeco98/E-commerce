import { API_URL } from './config.js';
import { state, loadCartFromStorage } from './state.js';
import { matchesCategoryFilter } from './utils.js';
import { renderCategories } from './components/categoryFilters.js';
import { createProductCard } from './components/productCard.js';
import { initDetailModal, openProductDetails } from './components/productDetailModal.js';
import { initCartSidebar } from './components/cartSidebar.js';

document.addEventListener('DOMContentLoaded', () => {
  initDetailModal();
  initCartSidebar();
  loadCartFromStorage();
  fetchProducts();
  setupSearch();
});

async function fetchProducts() {
  const spinner = document.getElementById('productsSpinner');
  const grid = document.getElementById('productsGrid');

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    state.allProducts = await response.json();
    
    spinner.classList.add('d-none');
    grid.classList.remove('d-none');
    
    renderCategories(renderProductsGrid);
    renderProductsGrid();
  } catch (error) {
    console.error('Error fetching products:', error);
    spinner.innerHTML = `
      <div class="text-danger text-center">
        <i class="bi bi-exclamation-triangle fs-1"></i>
        <h4 class="mt-2">Error al cargar productos</h4>
        <p>No se pudo conectar con el servidor. Intenta de nuevo más tarde.</p>
        <button class="btn btn-primary mt-2" id="btnRetryFetch">Reintentar</button>
      </div>
    `;
    document.getElementById('btnRetryFetch').addEventListener('click', () => location.reload());
  }
}

function renderProductsGrid() {
  const productsGrid = document.getElementById('productsGrid');
  const noProductsMsg = document.getElementById('noProductsMsg');

  const filteredProducts = state.allProducts.filter(prod => {
    const matchesCategory = matchesCategoryFilter(prod.category, state.selectedCategory);
    const matchesSearch = prod.title.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
                          prod.description.toLowerCase().includes(state.searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filteredProducts.length === 0) {
    productsGrid.classList.add('d-none');
    noProductsMsg.classList.remove('d-none');
    return;
  }

  productsGrid.classList.remove('d-none');
  noProductsMsg.classList.add('d-none');

  productsGrid.innerHTML = '';
  filteredProducts.forEach(prod => {
    const cardEl = createProductCard(prod, openProductDetails);
    productsGrid.appendChild(cardEl);
  });
}

function setupSearch() {
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim();
    renderProductsGrid();
  });
}
