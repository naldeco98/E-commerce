import { translateCategoryName, formatPrice } from '../utils.js';

export function createProductCard(product, onCardClick) {
  const col = document.createElement('div');
  col.className = 'col';
  
  col.innerHTML = `
    <div class="card h-100 product-card shadow-sm" data-id="${product.id}">
      <div class="product-card-img-container">
        <img src="${product.image}" class="product-card-img" alt="${product.title}">
      </div>
      <div class="card-body d-flex flex-column justify-content-between p-3 border-top">
        <div>
          <span class="text-uppercase text-muted fs-7 fw-bold mb-1 d-block">${translateCategoryName(product.category)}</span>
          <h6 class="card-title text-dark text-truncate-2 fw-semibold mb-2" style="height: 40px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">
            ${product.title}
          </h6>
        </div>
        <div class="d-flex justify-content-between align-items-center mt-3">
          <span class="fs-5 fw-bold text-dark">$ ${formatPrice(product.price)}</span>
          <button class="btn btn-sm btn-outline-primary rounded-pill px-3 py-1 btn-view-detail">
            Ver detalle
          </button>
        </div>
      </div>
    </div>
  `;

  col.querySelector('.product-card').addEventListener('click', () => {
    onCardClick(product);
  });

  return col;
}
