# Laboratorio de Aplicaciones Web Cliente: Proyecto Web E-Commerce

Este es un proyecto de e-commerce responsive, desarrollado con una interfaz simple y moderna utilizando **Bootstrap 5**, **JavaScript Vanilla** (Fetch API, DOM y LocalStorage) y **SweetAlert2** para las alertas interactivas.

* **Desarrollador**: [Nicolas Aldeco](https://github.com/naldeco98) - `@naldeco98`

---

## Características Implementadas

1. **Responsive Design**: Adaptabilidad garantizada en dispositivos móviles, tablets y ordenadores de escritorio usando la grilla fluida y clases de Bootstrap 5.
2. **Consumo de API Externa**: Carga dinámica de productos desde [FakeStoreAPI](https://fakestoreapi.com/products).
3. **Buscador en Tiempo Real**: Filtrado dinámico instantáneo de productos según el título y la descripción al escribir en el campo de búsqueda.
4. **Navegación por Categorías**: Filtros de categorías personalizados (Todas, Electrónica, Ropa, Deportes, Hogar, Muebles).
5. **Modal de Detalle del Producto**: Al hacer clic en un producto se muestra información extendida (Título, Categoría, Descripción, Precio, Imagen) con un botón para agregar directamente al carrito de compras.
6. **Carrito de Compras Persistente**:
   - Sidebar lateral (`Offcanvas`) interactivo para el manejo de los productos.
   - Badge indicador de cantidad total de productos en la barra de navegación.
   - Controles de incremento (`+`) y decremento (`-`) con deshabilitación cuando la cantidad llega a 1.
   - Botón de eliminación unitaria de productos.
   - Botones de acción global: "Finalizar compra" y "Eliminar todos los productos". Se deshabilitan si el carrito está vacío.
   - Persistencia completa en `localStorage` (mantiene los productos cargados tras recargar la página).
7. **Políticas de Accesibilidad**: Uso correcto de etiquetas estructurales semánticas de HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
8. **Feedback con SweetAlert2**: Mensajes estilizados y limpios al realizar acciones en el carrito (agregar, vaciar y finalizar compra).

---

## Tecnologías Utilizadas
* **HTML5**: Estructuración semántica.
* **CSS3 & Bootstrap 5**: Diseño visual responsivo y componentes preestablecidos (modales, offcanvas, cards, badges, botones).
* **JavaScript (ES6+)**: Lógica del DOM, persistencia de datos con LocalStorage y peticiones asíncronas con Fetch API.
* **SweetAlert2**: Notificaciones de feedback atractivas para el usuario.
* **Bootstrap Icons**: Iconos vectoriales ligeros para el carrito y el buscador.
