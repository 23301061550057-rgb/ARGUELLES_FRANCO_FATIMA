// PRODUCTOS - BASE DE DATOS
const productsData = [
    { id: 1, name: "Laptop Pro X1", price: 1299.99, category: "Electrónicos", rating: 4.8, reviews: 342, image: "https://i.ytimg.com/vi/vzalbHa-40I/sddefault.jpg", description: "Laptop profesional de alto rendimiento con procesador Intel i9" },
    { id: 2, name: "Auriculares Wireless Pro", price: 199.99, category: "Audio", rating: 4.6, reviews: 856, image: "https://www.apple.com/mx/airpods-pro/images/overview/magical/magical_experience_live_translation__gjk070yu926a_large.jpg", description: "Auriculares inalámbricos con cancelación de ruido activa" },
    { id: 3, name: "Cámara Digital 4K", price: 899.99, category: "Fotografía", rating: 4.9, reviews: 234, image: "https://m.media-amazon.com/images/I/71IgkGyANYL.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg", description: "Cámara profesional con grabación 4K y estabilización" },
    { id: 4, name: "Smartphone Ultra 5G", price: 999.99, category: "Electrónicos", rating: 4.7, reviews: 1203, image: "https://www.profesionalreview.com/wp-content/uploads/2021/02/samsung-s21-5g-colores.jpg", description: "Smartphone de última generación con 5G y cámara triple" },
    { id: 5, name: "Smartwatch Elite", price: 349.99, category: "Wearables", rating: 4.5, reviews: 678, image: "https://manuals.plus/wp-content/uploads/2023/03/boAt-Wave-Elite-Perfect-Fitness-Tracker-Smartwatch-Featured-Image.png", description: "Reloj inteligente con monitoreo de salud 24/7" },
    { id: 6, name: "Tablet Pro 12", price: 799.99, category: "Electrónicos", rating: 4.8, reviews: 445, image: "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/tablets/matepad-pro-12-2-2025/images/hero/huawei-matepad-pro-12-2-inch-kv.jpg", description: "Tablet profesional con pantalla de 12 pulgadas" },
    { id: 7, name: "Altavoz Bluetooth Premium", price: 149.99, category: "Audio", rating: 4.4, reviews: 920, image: "https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1690848825-61a5cLEUiqL.jpg?crop=1xw:1xh;center,top&resize=980:*", description: "Altavoz portátil con sonido 360 grados y resistencia al agua" },
    { id: 8, name: "Teclado Mecánico RGB", price: 129.99, category: "Electrónicos", rating: 4.7, reviews: 567, image: "https://media.mipc.com.mx/catalog/product/9/4/94692893.jpg?width=270&height=270&store=default&image-type=image", description: "Teclado mecánico gaming con switches Cherry MX" },
    { id: 9, name: "Mouse Gaming Pro", price: 79.99, category: "Electrónicos", rating: 4.6, reviews: 789, image: "https://media.mipc.com.mx/catalog/product/3/b/3bb7033866fa813948ba96496324a8d4.jpg?width=270&height=270&store=default&image-type=image", description: "Mouse gaming con sensor óptico de 16000 DPI" },
    { id: 10, name: "Monitor 4K UHD 27", price: 449.99, category: "Electrónicos", rating: 4.8, reviews: 432, image: "https://hp.widen.net/content/ybvdktcvoi/png/ybvdktcvoi.png?w=800&h=600&dpi=72&color=ffffff00", description: "Monitor profesional 4K con HDR10 y 144Hz" },
    { id: 11, name: "Cámara de Seguridad WiFi", price: 89.99, category: "Electrónicos", rating: 4.3, reviews: 654, image: "https://digitalreview.com.mx/wp-content/uploads/2024/12/camaras-de-seguridad-800x534.jpg", description: "Cámara inteligente con visión nocturna" },
    { id: 12, name: "Dron con Cámara 4K", price: 599.99, category: "Fotografía", rating: 4.7, reviews: 298, image: "https://umilesgroup.com/wp-content/uploads/2023/07/DJI-Mavic-Mini-3.png", description: "Dron profesional con cámara 4K estabilizada" },
    { id: 13, name: "Auriculares In-Ear", price: 89.99, category: "Audio", rating: 4.4, reviews: 1245, image: "https://i.ytimg.com/vi/RTY15fFcyMA/maxresdefault.jpg", description: "Auriculares in-ear inalámbricos con estuche de carga" },
    { id: 14, name: "Consola de Videojuegos", price: 499.99, category: "Electrónicos", rating: 4.9, reviews: 2134, image: "https://s3.us-east-2.amazonaws.com/ccp-prd-s3-uploads/2019/3/12/155c4cd3a00d8414e67f8039bf39d0247108f6ee.jpeg", description: "Consola de videojuegos de última generación 4K" },
    { id: 15, name: "Impresora Multifuncional", price: 199.99, category: "Electrónicos", rating: 4.2, reviews: 543, image: "https://coolboxmx.vtexassets.com/arquivos/ids/159098-800-800?v=638591863342830000&width=800&height=800&aspect=true", description: "Impresora láser multifuncional con WiFi" },
    { id: 16, name: "Bocina Inteligente", price: 99.99, category: "Audio", rating: 4.5, reviews: 876, image: "https://www.gruposintra.com.mx/wp-content/uploads/2024/12/D_NQ_NP_683450-MLV79358035811_092024-O.webp", description: "Bocina inteligente con asistente virtual" },
    { id: 17, name: "Disco Duro Externo 2TB", price: 79.99, category: "Electrónicos", rating: 4.6, reviews: 1098, image: "https://m.media-amazon.com/images/I/51QUHiWJg5L._AC_UF894,1000_QL80_.jpg", description: "Disco duro externo portátil de 2TB USB 3.0" },
    { id: 18, name: "Webcam Full HD", price: 69.99, category: "Electrónicos", rating: 4.4, reviews: 723, image: "https://www.cyberpuerta.mx/img/product/M/CP-LOGITECH-960-000764-1.png", description: "Webcam Full HD 1080p con micrófono integrado" }
];

console.log('Script cargado - Total de productos:', productsData.length);

let cart = [];
let wishlist = [];
let currentCategory = 'all';

window.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Cargado - Iniciando TechShop...');
    setTimeout(function() {
        loadProducts();
        initEvents();
        loadFromStorage();
        console.log('TechShop listo!');
    }, 100);
});

function loadFromStorage() {
    try {
        var savedCart = localStorage.getItem('techshop-cart');
        var savedWishlist = localStorage.getItem('techshop-wishlist');
        if (savedCart) {
            cart = JSON.parse(savedCart);
            updateCartCount();
        }
        if (savedWishlist) {
            wishlist = JSON.parse(savedWishlist);
            updateWishlistCount();
        }
    } catch (e) {
        console.error('Error al cargar del storage:', e);
    }
}

function saveToStorage() {
    try {
        localStorage.setItem('techshop-cart', JSON.stringify(cart));
        localStorage.setItem('techshop-wishlist', JSON.stringify(wishlist));
    } catch (e) {
        console.error('Error al guardar en storage:', e);
    }
}

function initEvents() {
    console.log('Inicializando eventos...');
    
    var searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            var search = e.target.value.toLowerCase();
            var filtered = productsData.filter(function(p) {
                return p.name.toLowerCase().includes(search) || p.description.toLowerCase().includes(search) || p.category.toLowerCase().includes(search);
            });
            renderProducts(filtered);
        });
    }

    var navLinks = document.querySelectorAll('.nav-link');
    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('click', function(e) {
            e.preventDefault();
            for (var j = 0; j < navLinks.length; j++) {
                navLinks[j].classList.remove('active');
            }
            this.classList.add('active');
            currentCategory = this.getAttribute('data-category');
            console.log('Categoría seleccionada:', currentCategory);
            loadProducts();
        });
    }

    var cartBtn = document.getElementById('cartBtn');
    var cartModal = document.getElementById('cartModal');
    var closeCartBtn = document.getElementById('closeCartBtn');

    if (cartBtn && cartModal && closeCartBtn) {
        cartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Click en carrito - Abriendo modal...');
            cartModal.classList.add('active');
            cartModal.style.display = 'flex';
            renderCart();
        });

        closeCartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            cartModal.classList.remove('active');
            cartModal.style.display = 'none';
        });

        cartModal.addEventListener('click', function(e) {
            if (e.target.id === 'cartModal') {
                cartModal.classList.remove('active');
                cartModal.style.display = 'none';
            }
        });
    }

    var wishlistBtn = document.getElementById('wishlistBtn');
    var wishlistModal = document.getElementById('wishlistModal');
    var closeWishlistBtn = document.getElementById('closeWishlistBtn');
    
    if (wishlistBtn && wishlistModal && closeWishlistBtn) {
        wishlistBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Click en favoritos - Abriendo modal...');
            wishlistModal.classList.add('active');
            wishlistModal.style.display = 'flex';
            renderWishlist();
        });

        closeWishlistBtn.addEventListener('click', function(e) {
            e.preventDefault();
            wishlistModal.classList.remove('active');
            wishlistModal.style.display = 'none';
        });

        wishlistModal.addEventListener('click', function(e) {
            if (e.target.id === 'wishlistModal') {
                wishlistModal.classList.remove('active');
                wishlistModal.style.display = 'none';
            }
        });
    }
}

function loadProducts() {
    console.log('Cargando productos para categoría:', currentCategory);
    var filtered = [];
    if (currentCategory === 'all') {
        filtered = productsData;
    } else {
        for (var i = 0; i < productsData.length; i++) {
            if (productsData[i].category === currentCategory) {
                filtered.push(productsData[i]);
            }
        }
    }
    console.log('Productos filtrados:', filtered.length);
    renderProducts(filtered);
}

function renderProducts(products) {
    var grid = document.getElementById('productsGrid');
    var countEl = document.getElementById('productCount');
    if (!grid || !countEl) return;
    
    countEl.textContent = products.length;
    
    if (products.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;"><h3 style="font-size: 24px; margin-bottom: 10px;">No se encontraron productos</h3><p style="color: #A595B8;">Intenta con otra categoría</p></div>';
        return;
    }

    var html = '';
    for (var i = 0; i < products.length; i++) {
        var p = products[i];
        var stars = '';
        for (var j = 0; j < Math.floor(p.rating); j++) {
            stars += '⭐';
        }
        
        html += '<div class="product-card">';
        html += '<img src="' + p.image + '" alt="' + p.name + '" class="product-image">';
        html += '<div class="product-info">';
        html += '<div class="product-category">' + p.category + '</div>';
        html += '<h3 class="product-name">' + p.name + '</h3>';
        html += '<p class="product-description">' + p.description + '</p>';
        html += '<div class="product-rating">';
        html += '<span class="stars">' + stars + '</span>';
        html += '<span class="reviews">(' + p.reviews + ')</span>';
        html += '</div>';
        html += '<div class="product-price">$' + p.price.toFixed(2) + '</div>';
        html += '<div class="product-actions">';
        html += '<button class="add-to-cart" onclick="addToCart(' + p.id + ')">Agregar</button>';
        html += '<button class="add-to-wishlist" onclick="addToWishlist(' + p.id + ')">❤️</button>';
        html += '</div></div></div>';
    }
    grid.innerHTML = html;
}

function addToCart(id) {
    var product = productsData.find(function(p) { return p.id === id; });
    var existing = cart.find(function(item) { return item.id === id; });
    
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 });
    }
    updateCartCount();
    saveToStorage();
    showNotification('Producto agregado al carrito');
}

function addToWishlist(id) {
    var index = wishlist.indexOf(id);
    if (index === -1) {
        wishlist.push(id);
        updateWishlistCount();
        saveToStorage();
        showNotification('Agregado a favoritos');
    } else {
        showNotification('Ya está en favoritos');
    }
}

function updateCartCount() {
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        total += cart[i].quantity;
    }
    var countEl = document.getElementById('cartCount');
    if (countEl) countEl.textContent = total;
}

function updateWishlistCount() {
    var countEl = document.getElementById('wishlistCount');
    if (countEl) countEl.textContent = wishlist.length;
}

function renderCart() {
    var container = document.getElementById('cartItems');
    var totalEl = document.getElementById('cartTotal');
    if (!container || !totalEl) return;
    
    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-cart"><h3>Tu carrito está vacío</h3><p>Agrega productos para comenzar tu compra</p></div>';
        totalEl.textContent = '0.00';
        return;
    }

    var total = 0;
    var html = '';
    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        total += item.price * item.quantity;
        html += '<div class="cart-item"><img src="' + item.image + '" alt="' + item.name + '" class="cart-item-image"><div class="cart-item-info"><div class="cart-item-name">' + item.name + '</div><div class="cart-item-price">$' + item.price.toFixed(2) + '</div><div class="cart-item-controls"><button class="qty-btn" onclick="updateQuantity(' + item.id + ', -1)">−</button><span style="min-width: 30px; text-align: center;">' + item.quantity + '</span><button class="qty-btn" onclick="updateQuantity(' + item.id + ', 1)">+</button><button class="remove-btn" onclick="removeFromCart(' + item.id + ')">Eliminar</button></div></div></div>';
    }
    container.innerHTML = html;
    totalEl.textContent = total.toFixed(2);
}

function renderWishlist() {
    var container = document.getElementById('wishlistItems');
    if (!container) return;
    
    if (wishlist.length === 0) {
        container.innerHTML = '<div class="empty-cart"><h3>Tu lista de favoritos está vacía</h3><p>Agrega productos que te gusten</p></div>';
        return;
    }

    var html = '';
    for (var i = 0; i < wishlist.length; i++) {
        var productId = wishlist[i];
        var product = productsData.find(function(p) { return p.id === productId; });
        if (product) {
            var stars = '';
            for (var j = 0; j < Math.floor(product.rating); j++) {
                stars += '⭐';
            }
            html += '<div class="cart-item" style="border-bottom: 1px solid var(--border-color);"><img src="' + product.image + '" alt="' + product.name + '" class="cart-item-image"><div class="cart-item-info"><div class="cart-item-name">' + product.name + '</div><div style="color: var(--rating-color); margin: 5px 0;">' + stars + ' (' + product.reviews + ')</div><div class="cart-item-price">$' + product.price.toFixed(2) + '</div><div class="cart-item-controls" style="margin-top: 10px;"><button class="add-to-cart" style="padding: 8px 16px;" onclick="addToCartFromWishlist(' + product.id + ')">Agregar al Carrito</button><button class="remove-btn" onclick="removeFromWishlist(' + product.id + ')">Quitar</button></div></div></div>';
        }
    }
    container.innerHTML = html;
}

function addToCartFromWishlist(id) {
    addToCart(id);
}

function removeFromWishlist(id) {
    wishlist = wishlist.filter(function(itemId) { return itemId !== id; });
    updateWishlistCount();
    saveToStorage();
    renderWishlist();
    showNotification('Eliminado de favoritos');
}

function updateQuantity(id, change) {
    var item = cart.find(function(i) { return i.id === id; });
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCartCount();
            saveToStorage();
            renderCart();
        }
    }
}

function removeFromCart(id) {
    cart = cart.filter(function(item) { return item.id !== id; });
    updateCartCount();
    saveToStorage();
    renderCart();
    showNotification('Producto eliminado');
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    var cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.classList.remove('active');
        cartModal.style.display = 'none';
    }
    showCheckoutModal();
}

function showCheckoutModal() {
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].quantity;
    }
    var modalHTML = '<div class="modal active" id="checkoutModal" style="display: flex;"><div class="modal-content" style="max-width: 500px;"><div class="modal-header"><h2>Finalizar Compra</h2><button class="close-btn" onclick="closeCheckoutModal()">✕</button></div><div class="modal-body"><div style="background: #f0f0f0; padding: 15px; border-radius: 8px; margin-bottom: 20px;"><h3 style="margin-bottom: 10px;">Resumen de Compra</h3><p style="margin-bottom: 5px;">Productos: ' + cart.length + '</p><p style="font-size: 24px; font-weight: bold; color: #FFB5DA;">Total: $' + total.toFixed(2) + '</p></div><form id="checkoutForm" onsubmit="processPayment(event)"><div style="margin-bottom: 15px;"><label style="display: block; margin-bottom: 5px; font-weight: bold;">Nombre Completo</label><input type="text" id="fullName" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;"></div><div style="margin-bottom: 15px;"><label style="display: block; margin-bottom: 5px; font-weight: bold;">Email</label><input type="email" id="email" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;"></div><div style="margin-bottom: 15px;"><label style="display: block; margin-bottom: 5px; font-weight: bold;">Dirección</label><textarea id="address" required rows="3" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;"></textarea></div><div style="margin-bottom: 15px;"><label style="display: block; margin-bottom: 5px; font-weight: bold;">Número de Tarjeta</label><input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" maxlength="19" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;"></div><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;"><div><label style="display: block; margin-bottom: 5px; font-weight: bold;">Vencimiento</label><input type="text" id="expiry" placeholder="MM/AA" maxlength="5" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;"></div><div><label style="display: block; margin-bottom: 5px; font-weight: bold;">CVV</label><input type="text" id="cvv" placeholder="123" maxlength="3" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;"></div></div><button type="submit" class="btn-primary btn-large">Pagar $' + total.toFixed(2) + '</button></form></div></div></div>';
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function closeCheckoutModal() {
    var modal = document.getElementById('checkoutModal');
    if (modal) modal.remove();
}

function processPayment(event) {
    event.preventDefault();
    var fullName = document.getElementById('fullName').value;
    var email = document.getElementById('email').value;
    showNotification('Procesando pago...');
    setTimeout(function() {
        cart = [];
        updateCartCount();
        saveToStorage();
        closeCheckoutModal();
        showSuccessModal(fullName, email);
    }, 2000);
}

function showSuccessModal(name, email) {
    var orderNumber = 'TS-' + Math.floor(Math.random() * 1000000);
    var successHTML = '<div class="modal active" id="successModal" style="display: flex;"><div class="modal-content" style="max-width: 400px; text-align: center;"><div class="modal-body" style="padding: 40px 20px;"><div style="font-size: 80px; margin-bottom: 20px;">✅</div><h2 style="color: #B8E6D5; margin-bottom: 15px;">Compra Exitosa</h2><p style="margin-bottom: 10px;">Gracias ' + name + '</p><p style="margin-bottom: 20px;">Email: ' + email + '</p><div style="background: #f0f0f0; padding: 15px; border-radius: 8px; margin-bottom: 20px;"><p style="font-size: 14px; margin-bottom: 5px;">Número de Orden</p><p style="font-size: 24px; font-weight: bold; color: #FFB5DA;">' + orderNumber + '</p></div><button class="btn-primary btn-large" onclick="closeSuccessModal()">Seguir Comprando</button></div></div></div>';
    document.body.insertAdjacentHTML('beforeend', successHTML);
}

function closeSuccessModal() {
    var modal = document.getElementById('successModal');
    if (modal) modal.remove();
}

function showNotification(msg) {
    var notification = document.createElement('div');
    notification.textContent = msg;
    notification.style.cssText = 'position: fixed; top: 100px; right: 20px; background: #B8E6D5; color: #6B5B7A; padding: 15px 25px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.2); z-index: 3000; font-weight: bold;';
    document.body.appendChild(notification);
    setTimeout(function() { notification.remove(); }, 2500);
}

console.log('Script completamente cargado');