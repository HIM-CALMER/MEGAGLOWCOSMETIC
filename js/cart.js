// ============================================
// SHOPPING CART MODULE
// ============================================

import { formatPrice, calculateCartTotals, calculateSavings } from './utils.js';

class ShoppingCart {
    constructor() {
        this.items = this.loadCart();
        this.render();
    }

    /**
     * Load cart from localStorage
     */
    loadCart() {
        const savedCart = localStorage.getItem('megaglowCart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    /**
     * Save cart to localStorage
     */
    saveCart() {
        localStorage.setItem('megaglowCart', JSON.stringify(this.items));
    }

    /**
     * Add product to cart
     */
    addProduct(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                brand: product.brand,
                price: product.price,
                originalPrice: product.originalPrice,
                image: product.image,
                quantity: quantity
            });
        }

        this.saveCart();
        this.render();
    }

    /**
     * Remove product from cart
     */
    removeProduct(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.render();
    }

    /**
     * Update product quantity
     */
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeProduct(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.render();
            }
        }
    }

    /**
     * Clear entire cart
     */
    clearCart() {
        this.items = [];
        this.saveCart();
        this.render();
    }

    /**
     * Get cart totals
     */
    getTotals() {
        return calculateCartTotals(this.items);
    }

    /**
     * Render cart UI
     */
    render() {
        const cartContent = document.getElementById('cartContent');
        const cartCount = document.getElementById('cartCount');
        const cartDrawer = document.getElementById('cartDrawer');

        // Update cart count
        const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;

        // Empty cart message
        if (this.items.length === 0) {
            cartContent.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            this.updateCartSummary();
            return;
        }

        // Render cart items
        cartContent.innerHTML = this.items.map(item => this.renderCartItem(item)).join('');

        // Add event listeners to quantity buttons
        this.attachEventListeners();

        // Update summary
        this.updateCartSummary();
    }

    /**
     * Render single cart item HTML
     */
    renderCartItem(item) {
        return `
            <div class="cart-item" data-product-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image" loading="lazy">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn qty-decrease" data-product-id="${item.id}">−</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn qty-increase" data-product-id="${item.id}">+</button>
                    </div>
                    <div class="remove-btn" data-product-id="${item.id}">Remove</div>
                </div>
            </div>
        `;
    }

    /**
     * Attach event listeners to cart items
     */
    attachEventListeners() {
        // Quantity buttons
        document.querySelectorAll('.qty-increase').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = e.target.dataset.productId;
                const item = this.items.find(i => i.id === productId);
                this.updateQuantity(productId, item.quantity + 1);
            });
        });

        document.querySelectorAll('.qty-decrease').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = e.target.dataset.productId;
                const item = this.items.find(i => i.id === productId);
                this.updateQuantity(productId, item.quantity - 1);
            });
        });

        // Remove buttons
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = e.target.dataset.productId;
                this.removeProduct(productId);
            });
        });
    }

    /**
     * Update cart summary (totals, delivery progress, savings)
     */
    updateCartSummary() {
        const totals = this.getTotals();
        const deliveryProgress = document.getElementById('deliveryProgress');
        const deliveryText = document.getElementById('deliveryText');
        const subtotal = document.getElementById('subtotal');
        const deliveryCharge = document.getElementById('deliveryCharge');
        const cartTotal = document.getElementById('cartTotal');
        const savingsBadge = document.getElementById('savingsBadge');
        const savingsAmount = document.getElementById('savingsAmount');

        // Update totals display
        subtotal.textContent = formatPrice(totals.subtotal);
        deliveryCharge.textContent = totals.delivery === 0 ? 'FREE' : formatPrice(totals.delivery);
        cartTotal.textContent = formatPrice(totals.total);

        // Update delivery progress bar
        const progress = Math.min((totals.subtotal / 50) * 100, 100);
        deliveryProgress.style.width = `${progress}%`;

        if (totals.subtotal >= 50) {
            deliveryText.textContent = '🎉 FREE DELIVERY!';
        } else {
            const remaining = 50 - totals.subtotal;
            deliveryText.textContent = `${formatPrice(remaining)} away from free delivery`;
        }

        // Update savings badge
        if (totals.savings > 0) {
            savingsBadge.style.display = 'flex';
            savingsAmount.textContent = formatPrice(totals.savings);
        } else {
            savingsBadge.style.display = 'none';
        }
    }

    /**
     * Get cart items for checkout
     */
    getCheckoutData() {
        return {
            items: this.items,
            totals: this.getTotals()
        };
    }
}

export default ShoppingCart;
