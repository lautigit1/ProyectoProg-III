document.addEventListener('DOMContentLoaded', () => {
    const productos = [
        { id: 1, nombre: 'Buzo Lafayette Negro', categoria: 'buzos', precio: 55.00, imagen: 'img/Buzo negro.jpeg' },
        { id: 2, nombre: 'Buzo Givenchy Negro', categoria: 'buzos', precio: 95.00, imagen: 'img/Buzo Givenchy.jpeg' },
        { id: 3, nombre: 'Buzo Fresh Eyes Celeste', categoria: 'buzos', precio: 48.50, imagen: 'img/Buzo Blanco.jpeg' },
        { id: 4, nombre: 'Buzo Graffiti Beige', categoria: 'buzos', precio: 52.00, imagen: 'img/Boys\' Sweatshirts _ ZARA United States.jpeg' },
        { id: 5, nombre: 'Buzo Cuello Redondo Marrón', categoria: 'buzos', precio: 42.99, imagen: 'img/download.jpeg' },
        { id: 15, nombre: 'Buzo Liso Beige', categoria: 'buzos', precio: 45.00, imagen: 'img/TAPERED PLUSH PANTS.jpeg'},
        { id: 16, nombre: 'Buzo Explorer Verde', categoria: 'buzos', precio: 50.00, imagen: 'img/SUDADERA ESTAMPADO RELIEVE.jpeg'},
        { id: 23, nombre: 'Buzo Urbano Lila', categoria: 'buzos', precio: 58.00, imagen: 'img/Buzo rosado.jpeg' },
        { id: 24, nombre: 'Sweater Rayado con Cierre', categoria: 'buzos', precio: 62.00, imagen: 'img/Prendas de Punto de Niña _ ZARA España.jpeg'},
        { id: 6, nombre: 'Pantalón Cargo Lavado Beige', categoria: 'pantalones', precio: 75.00, imagen: 'img/Cargo marron.jpeg' },
        { id: 7, nombre: 'Pantalón Cargo Técnico Gris', categoria: 'pantalones', precio: 80.00, imagen: 'img/Cargo gris oscuro.jpeg' },
        { id: 8, nombre: 'Pantalón Cargo Jean Gris', categoria: 'pantalones', precio: 78.50, imagen: 'img/Cargo gris.jpeg' },
        { id: 9, nombre: 'Jean Recto Negro', categoria: 'pantalones', precio: 68.00, imagen: 'img/download (1).jpeg' },
        { id: 17, nombre: 'Jean Ancho con Rotos', categoria: 'pantalones', precio: 72.00, imagen: 'img/How to Style Wide-Leg Jeans_ 21 Outfit Ideas to Try in 2025.jpeg'},
        { id: 18, nombre: 'Jean Carpintero Azul', categoria: 'pantalones', precio: 69.50, imagen: 'img/Pantalon azul cargo.jpeg'},
        { id: 19, nombre: 'Jean Ancho Rotos Celeste', categoria: 'pantalones', precio: 71.00, imagen: 'img/Jeans Para Meninas Ver Tudo _ ZARA Brasil.jpeg'},
        { id: 25, nombre: 'Jean Slouchy Azul', categoria: 'pantalones', precio: 65.00, imagen: 'img/Estos son los 5 estilos de jeans que triunfan en el street-style.jpeg'},
        { id: 10, nombre: 'Chomba Lisa Azul Marino', categoria: 'remeras', precio: 35.00, imagen: 'img/___ New Ver Tudo _ ZARA Brasil.jpeg' },
        { id: 13, nombre: 'Remera Fly Master Gris', categoria: 'remeras', precio: 28.00, imagen: 'img/Remera Gris.jpeg'},
        { id: 14, nombre: 'Remera Tokyo Negra', categoria: 'remeras', precio: 27.50, imagen: 'img/Remera Negra.jpeg'},
        { id: 20, nombre: 'Remera Urban Artist Negra', categoria: 'remeras', precio: 29.00, imagen: 'img/Playeras para Niño _ ZARA.jpeg'},
        { id: 21, nombre: 'Remera Lisa Blanca', categoria: 'remeras', precio: 22.00, imagen: 'img/Remera Blanca.jpeg'},
        { id: 26, nombre: 'Remera "74" Gris Oscuro', categoria: 'remeras', precio: 26.50, imagen: 'img/Remera 24.jpeg'},
        { id: 22, nombre: 'Camisa Oversize Amarilla', categoria: 'camisas', precio: 40.00, imagen: 'img/PANTALON LARGE À TAILLE ÉLASTIQUE.jpeg'},
        { id: 27, nombre: 'Camisa Satinada a Rayas', categoria: 'camisas', precio: 45.50, imagen: 'img/Camisa satinada de rayas.jpeg'}
    ];
    
    // --- Elementos del DOM ---
    const productosContainer = document.getElementById('productos-container');
    const carritoFlotanteBtn = document.getElementById('carrito-flotante-btn');
    const carritoFlotante = document.getElementById('carrito-flotante');
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navOverlay = document.querySelector('.nav-overlay');
    const pageOverlay = document.querySelector('.page-overlay');
    const navOverlayClose = document.querySelector('.nav-overlay-close');
    const navOverlayContent = document.querySelector('.nav-overlay-content');
    
    let carritoItemsContainer, carritoTotalPrecio, vaciarCarritoBtn;
    if (carritoFlotante) {
        carritoItemsContainer = carritoFlotante.querySelector('.carrito-items');
        carritoTotalPrecio = carritoFlotante.querySelector('#carrito-total-precio');
        vaciarCarritoBtn = carritoFlotante.querySelector('#vaciar-carrito');
    }

    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

    function renderizarProductos(productosAMostrar) {
        if (!productosContainer) return;
        productosContainer.innerHTML = '';
        productosAMostrar.forEach(producto => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${producto.imagen}" alt="${producto.nombre}">
                <div class="product-card-info">
                    <p>${producto.nombre}</p>
                    <span>$${producto.precio.toFixed(2)}</span>
                    <button class="agregar-carrito-btn" data-id="${producto.id}">Agregar al Carrito</button>
                </div>
            `;
            productosContainer.appendChild(card);
        });
    }

    function agregarAlCarrito(productoId) {
        const itemExistente = carrito.find(item => item.id === productoId);
        if (itemExistente) {
            itemExistente.cantidad++;
        } else {
            const productoEncontrado = productos.find(p => p.id === productoId);
            carrito.push({ ...productoEncontrado, cantidad: 1 });
        }
        actualizarCarrito();
    }

    function eliminarDelCarrito(productoId) {
        carrito = carrito.filter(item => item.id !== productoId);
        actualizarCarrito();
    }

    function actualizarCarrito() {
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
            cartCount.textContent = totalItems;
        }

        if (carritoItemsContainer) {
            carritoItemsContainer.innerHTML = '';
            if (carrito.length === 0) {
                carritoItemsContainer.innerHTML = '<p style="padding: 20px 0; text-align: center; color: var(--text-secondary);">Tu carrito está vacío.</p>';
                carritoTotalPrecio.textContent = '$0.00';
            } else {
                let total = 0;
                carrito.forEach(item => {
                    const itemDiv = document.createElement('div');
                    itemDiv.className = 'carrito-item-flotante';
                    itemDiv.innerHTML = `
                        <img src="${item.imagen}" alt="${item.nombre}">
                        <div class="item-info">
                            <span>${item.nombre} (x${item.cantidad})</span>
                            <span>$${(item.precio * item.cantidad).toFixed(2)}</span>
                        </div>
                        <button class="eliminar-item-btn" data-id="${item.id}">&times;</button>
                    `;
                    carritoItemsContainer.appendChild(itemDiv);
                    total += item.precio * item.cantidad;
                });
                carritoTotalPrecio.textContent = `$${total.toFixed(2)}`;
            }
        }
        localStorage.setItem('carrito', JSON.stringify(carrito));
    }

    function vaciarCarrito() {
        carrito = [];
        actualizarCarrito();
    }

    function filtrarYRenderizar(categoria) {
        if (!productosContainer) return;
        let productosFiltrados;
        if (categoria === 'todos' || !categoria) {
            productosFiltrados = productos;
        } else {
            productosFiltrados = productos.filter(producto => producto.categoria === categoria);
        }
        renderizarProductos(productosFiltrados);
    }

    function toggleMenu() {
        hamburgerMenu.classList.toggle('open');
        navOverlay.classList.toggle('open');
        pageOverlay.classList.toggle('open');
    }

    if (hamburgerMenu && navOverlay) {
        hamburgerMenu.addEventListener('click', toggleMenu);
        pageOverlay.addEventListener('click', toggleMenu);
        navOverlayClose.addEventListener('click', toggleMenu);
    }
    
    if (navOverlayContent) {
        navOverlayContent.addEventListener('click', (e) => {
            if (e.target.tagName === 'A' && e.target.getAttribute('href')) {
                // No necesitamos hacer nada extra aquí, el enlace funcionará normalmente.
                // El menú se puede cerrar haciendo clic en el overlay o la X.
            }
        });
    }

    if(carritoItemsContainer) {
        carritoItemsContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('eliminar-item-btn')) {
                const id = parseInt(e.target.dataset.id);
                eliminarDelCarrito(id);
            }
        });
    }

    if (carritoFlotanteBtn && carritoFlotante) {
        carritoFlotanteBtn.addEventListener('click', () => {
            carritoFlotante.classList.toggle('mostrar');
        });
    }

    if (productosContainer) {
        productosContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('agregar-carrito-btn')) {
                const id = parseInt(e.target.getAttribute('data-id'));
                agregarAlCarrito(id);
            }
        });
    }

    if (vaciarCarritoBtn) vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
    
    function filtrarDesdeURL() {
        const parametrosURL = new URLSearchParams(window.location.search);
        return parametrosURL.get('categoria') || 'todos';
    }

    const categoriaInicial = filtrarDesdeURL();
    filtrarYRenderizar(categoriaInicial);
    actualizarCarrito();
});