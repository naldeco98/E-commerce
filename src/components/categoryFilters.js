import { state } from '../state.js';

export function renderCategories(onCategoryClick) {
  const categoriesContainer = document.getElementById('categoriesContainer');
  const spinner = document.getElementById('categoriesSpinner');
  
  if (spinner) spinner.remove();

  const categoryFilters = [
    { id: 'all', name: 'Todas' },
    { id: 'electronics', name: 'Electrónica' },
    { id: 'clothing', name: 'Ropa' },
    { id: 'sports', name: 'Deportes' },
    { id: 'home', name: 'Hogar' },
    { id: 'furniture', name: 'Muebles' }
  ];

  categoriesContainer.innerHTML = '';

  categoryFilters.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `btn btn-dark rounded-pill px-4 py-2 category-btn ${state.selectedCategory === cat.id ? 'active' : ''}`;
    btn.dataset.category = cat.id;
    btn.textContent = cat.name;
    
    btn.addEventListener('click', () => {
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      state.selectedCategory = cat.id;
      onCategoryClick();
    });

    categoriesContainer.appendChild(btn);
  });
}
