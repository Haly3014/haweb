// --- STATE ---
const state = {
    cart: JSON.parse(localStorage.getItem('violet_cart')) || [],
    currentView: 'product', // 'product', 'checkout', 'success'
    productSelection: {
        size: PRODUCT_DATA.sizes.find(s => s.default),
        type: PRODUCT_DATA.types.find(t => t.default),
        text: ''
    }
};

// --- DOM ELEMENTS ---
const elements = {
    // Nav
    navHome: document.getElementById('nav-home'),
    navProducts: document.getElementById('nav-products'),
    // Views
    viewProduct: document.getElementById('view-product'),
    viewCheckout: document.getElementById('view-checkout'),
    viewSuccess: document.getElementById('view-success'),
    // Cart
    cartToggle: document.getElementById('cart-toggle'),
    cartClose: document.getElementById('btn-close-cart'),
    cartPanel: document.getElementById('cart-panel'),
    cartOverlay: document.getElementById('cart-overlay'),
    cartItemsList: document.getElementById('cart-items'),
    cartBadge: document.getElementById('cart-badge'),
    cartTotalPrice: document.getElementById('cart-total-price'),
    btnCheckout: document.getElementById('btn-checkout'),
    // Product Main
    productPrice: document.getElementById('product-price'),
    sizeOptionsContainer: document.getElementById('size-options'),
    typeOptionsContainer: document.getElementById('type-options'),
    customText: document.getElementById('custom-text'),
    charCurrent: document.getElementById('char-current'),
    btnAddCart: document.getElementById('btn-add-cart'),
    btnBuyNow: document.getElementById('btn-buy-now'),
    // Related
    relatedContainer: document.getElementById('related-products-grid'),
    // Checkout
    summaryItems: document.getElementById('summary-items'),
    summarySubtotal: document.getElementById('summary-subtotal'),
    summaryTotal: document.getElementById('summary-total'),
    checkoutForm: document.getElementById('checkout-form'),
    btnBackCart: document.getElementById('btn-back-to-cart'),
    btnContinueShopping: document.getElementById('btn-continue-shopping')
};

// --- UTILS ---
const formatPrice = (price) => {
    return price.toLocaleString('vi-VN') + 'đ';
};

const calcCurrentProductPrice = () => {
    return PRODUCT_DATA.basePrice + state.productSelection.size.priceMod + state.productSelection.type.priceMod;
};

// --- RENDERERS ---

const renderProductOptions = () => {
    // Sizes
    elements.sizeOptionsContainer.innerHTML = PRODUCT_DATA.sizes.map(size => `
        <label class="radio-tile">
            <input type="radio" name="size" value="${size.id}" ${size.id === state.productSelection.size.id ? 'checked' : ''}>
            <div class="tile-content">
                <span>${size.label}</span>
            </div>
        </label>
    `).join('');

    // Types
    elements.typeOptionsContainer.innerHTML = PRODUCT_DATA.types.map(type => `
        <label class="radio-tile">
            <input type="radio" name="type" value="${type.id}" ${type.id === state.productSelection.type.id ? 'checked' : ''}>
            <div class="tile-content">
                <span>${type.label}</span>
            </div>
        </label>
    `).join('');

    // Update listeners for radios
    document.querySelectorAll('input[name="size"]').forEach(input => {
        input.addEventListener('change', (e) => {
            state.productSelection.size = PRODUCT_DATA.sizes.find(s => s.id === e.target.value);
            updateProductPriceDOM();
        });
    });
    document.querySelectorAll('input[name="type"]').forEach(input => {
        input.addEventListener('change', (e) => {
            state.productSelection.type = PRODUCT_DATA.types.find(t => t.id === e.target.value);
            updateProductPriceDOM();
        });
    });
};

const renderRelatedProducts = () => {
    elements.relatedContainer.innerHTML = RELATED_PRODUCTS.map(prod => `
        <div class="product-card" onclick="alert('Tính năng nhấp vào sản phẩm liên quan: chuyển hướng đến /product/${prod.id}')">
            <div class="card-img">
                <img src="${prod.image}" alt="${prod.name}">
            </div>
            <div class="card-info">
                <div class="card-tags">
                    ${prod.tags.map(tag => `<span class="badge ${tag==='Bestseller'?'badge-secondary':''}">${tag}</span>`).join('')}
                </div>
                <h3 class="card-title">${prod.name}</h3>
                <div class="card-price">${formatPrice(prod.price)}</div>
            </div>
        </div>
    `).join('');
};

const updateProductPriceDOM = () => {
    elements.productPrice.textContent = formatPrice(calcCurrentProductPrice());
};

const renderCart = () => {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartBadge.textContent = totalItems;
    
    // Save to local storage
    localStorage.setItem('violet_cart', JSON.stringify(state.cart));

    if (state.cart.length === 0) {
        elements.cartItemsList.innerHTML = '<div class="empty-cart">Giỏ hàng của bạn đang trống :(<br><br><i class="fa-solid fa-cake-candles fa-2x" style="color:var(--primary-light)"></i></div>';
        elements.cartTotalPrice.textContent = '0đ';
        elements.btnCheckout.disabled = true;
        elements.btnCheckout.style.opacity = '0.5';
        return;
    }

    elements.btnCheckout.disabled = false;
    elements.btnCheckout.style.opacity = '1';

    elements.cartItemsList.innerHTML = state.cart.map((item, index) => `
        <div class="cart-item">
            <img src="images/main_hero_cake.png" alt="Cake" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-meta">Size: ${item.size.label}</div>
                <div class="cart-item-meta">Loại: ${item.type.label}</div>
                ${item.text ? `<div class="cart-item-meta"><i>Chữ: "${item.text}"</i></div>` : ''}
                <div class="cart-item-actions">
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="qty-control">
                        <button class="qty-btn" onclick="updateCartQty(${index}, -1)">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartQty(${index}, 1)">+</button>
                    </div>
                </div>
                <button class="btn-remove" onclick="removeFromCart(${index})">Xóa</button>
            </div>
        </div>
    `).join('');

    const totalPrice = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    elements.cartTotalPrice.textContent = formatPrice(totalPrice);
};

const renderCheckoutSummary = () => {
    if (state.cart.length === 0) return;
    elements.summaryItems.innerHTML = state.cart.map(item => `
        <div class="summary-item">
            <div class="summary-item-name">
                <strong>${item.name}</strong> x ${item.quantity}
                <div style="font-size:0.8rem; color:#888;">${item.size.label}, ${item.type.label}</div>
            </div>
            <div class="summary-item-price">${formatPrice(item.price * item.quantity)}</div>
        </div>
    `).join('');
    
    const totalPrice = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    elements.summarySubtotal.textContent = formatPrice(totalPrice);
    elements.summaryTotal.textContent = formatPrice(totalPrice);
};

// --- ACTIONS ---

const addToCart = (goToCheckout = false) => {
    const price = calcCurrentProductPrice();
    const newItem = {
        id: PRODUCT_DATA.id + '-' + Date.now(),
        name: PRODUCT_DATA.name,
        size: state.productSelection.size,
        type: state.productSelection.type,
        text: state.productSelection.text,
        price: price,
        quantity: 1
    };
    
    // Check if similar item exists (same id, size, type, text)
    const existingIndex = state.cart.findIndex(item => 
        item.size.id === newItem.size.id && 
        item.type.id === newItem.type.id && 
        item.text === newItem.text
    );

    if (existingIndex > -1) {
        state.cart[existingIndex].quantity += 1;
    } else {
        state.cart.push(newItem);
    }

    renderCart();

    // Show temporary feedback (like a toast, but we'll animate badge instead here to keep it simple)
    elements.cartBadge.style.transform = "scale(1.5)";
    setTimeout(() => { elements.cartBadge.style.transform = "scale(1)"; }, 300);

    if (goToCheckout) {
        switchView('checkout');
    } else {
        toggleCart(true);
    }
};

window.updateCartQty = (index, delta) => {
    if (state.cart[index].quantity + delta > 0) {
        state.cart[index].quantity += delta;
        renderCart();
        if (state.currentView === 'checkout') renderCheckoutSummary();
    }
};

window.removeFromCart = (index) => {
    state.cart.splice(index, 1);
    renderCart();
    if (state.currentView === 'checkout') {
        if(state.cart.length === 0){
             switchView('product');
             toggleCart(true);
        } else {
             renderCheckoutSummary();
        }
    }
};

const toggleCart = (show) => {
    if (show) {
        elements.cartPanel.classList.add('active');
        elements.cartOverlay.classList.add('active');
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    } else {
        elements.cartPanel.classList.remove('active');
        elements.cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
};

const switchView = (viewName) => {
    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
    
    if (viewName === 'product') {
        elements.viewProduct.classList.add('active');
        window.scrollTo(0,0);
    } else if (viewName === 'checkout') {
        // Must hide cart panel if it's open
        toggleCart(false);
        if (state.cart.length === 0) {
            alert('Giỏ hàng trống!');
            switchView('product');
            return;
        }
        renderCheckoutSummary();
        elements.viewCheckout.classList.add('active');
        window.scrollTo(0,0);
    } else if (viewName === 'success') {
        elements.viewSuccess.classList.add('active');
        window.scrollTo(0,0);
    }
    state.currentView = viewName;
};

// --- EVENT LISTENERS ---

// Text input character limit
elements.customText.addEventListener('input', (e) => {
    state.productSelection.text = e.target.value;
    elements.charCurrent.textContent = e.target.value.length;
});

// Cart interactions
elements.btnAddCart.addEventListener('click', () => addToCart(false));
elements.btnBuyNow.addEventListener('click', () => addToCart(true));
elements.cartToggle.addEventListener('click', () => toggleCart(true));
elements.cartClose.addEventListener('click', () => toggleCart(false));
elements.cartOverlay.addEventListener('click', () => toggleCart(false));
elements.btnCheckout.addEventListener('click', () => switchView('checkout'));

// Navigation
elements.navHome.addEventListener('click', (e) => { e.preventDefault(); switchView('product'); });
elements.navProducts.addEventListener('click', (e) => { e.preventDefault(); switchView('product'); });
elements.btnBackCart.addEventListener('click', () => { switchView('product'); toggleCart(true); });
elements.btnContinueShopping.addEventListener('click', () => {
    switchView('product');
});

// Checkout Form
elements.checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // In real app: send data to server
    // Mock success:
    state.cart = [];
    renderCart(); // clears cart local storage too
    switchView('success');
    elements.checkoutForm.reset();
});

// --- INIT ---
const init = () => {
    renderProductOptions();
    renderRelatedProducts();
    updateProductPriceDOM();
    renderCart();
};

init();
