// --- 1. DATOS Y VARIABLES ---

// Lista de productos de la tienda
const products = [
    { id: 1, name: 'Laptop Pro', price: 1200, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=2826&auto=format&fit=crop' },
    { id: 2, name: 'Smartphone X', price: 800, image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=2706&auto=format&fit=crop' },
    { id: 3, name: 'Auriculares Inalámbricos', price: 150, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2940&auto=format&fit=crop' },
    { id: 4, name: 'Smartwatch 2', price: 250, image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=2864&auto=format&fit=crop' },
];

// El carrito. Se carga desde localStorage para que no se borre al recargar.
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// --- 2. FUNCIONES PRINCIPALES ---

/**
 * Dibuja todos los productos en la vista de productos.
 */
function renderProducts() {
    const productList = document.getElementById('product-list');
    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})">Agregar al Carrito</button>
        </div>
    `).join('');
}

/**
 * Dibuja los items del carrito y el total en la vista del carrito.
 */
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');

    // Si el carrito está vacío
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Tu carrito está vacío.</p>';
        cartTotal.innerHTML = '';
        cartCount.textContent = 0;
        return;
    }

    // Dibuja cada item
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span>${item.name} (x${item.quantity})</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
            <button onclick="removeFromCart(${item.id})">Eliminar</button>
        </div>
    `).join('');

    // Calcula y muestra el total
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotal.innerHTML = `
        <p>Total: $${total.toFixed(2)}</p>
        <button onclick="checkout()">Pagar</button>
    `;

    // Actualiza el contador del carrito en el header
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

/**
 * Añade un producto al carrito o incrementa su cantidad.
 */
function addToCart(productId) {
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        const product = products.find(p => p.id === productId);
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart)); // Guardar en localStorage
    renderCart();
    alert('Producto añadido al carrito');
}

/**
 * Elimina un producto del carrito.
 */
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart)); // Guardar en localStorage
    renderCart();
}

/**
 * Simula el proceso de pago.
 */
function checkout() {
    alert('¡Gracias por tu compra!');
    cart = []; // Vaciar el carrito
    localStorage.removeItem('cart'); // Limpiar localStorage
    renderCart();
    showProductsView(); // Volver a la vista de productos
}

// --- 3. MANEJO DE VISTAS ---

/**
 * Muestra la vista de productos y oculta la del carrito.
 */
function showProductsView() {
    document.getElementById('products-view').style.display = 'block';
    document.getElementById('cart-view').style.display = 'none';
}

/**
 * Muestra la vista del carrito y oculta la de productos.
 */
function showCartView() {
    document.getElementById('products-view').style.display = 'none';
    document.getElementById('cart-view').style.display = 'block';
}

// --- 4. INICIALIZACIÓN ---

// Código que se ejecuta al cargar la página
renderProducts();
renderCart();
