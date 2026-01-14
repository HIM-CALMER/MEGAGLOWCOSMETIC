// ============================================
// PRODUCT RENDERING MODULE
// ============================================

import { formatPrice, isLimitedStock, isSellingFast, generateStarRating } from './utils.js';

class ProductRenderer {
    constructor(cart) {
        this.cart = cart;
    }

    /**
     * Render product card HTML
     */
    renderProductCard(product) {
        const starRating = generateStarRating(product.rating);
        const hasSavings = product.originalPrice && product.originalPrice > product.price;
        
        let badges = '';
        if (isSellingFast(product.stockLevel)) {
            badges += '<span class="badge selling-fast">Selling Fast</span>';
        } else if (isLimitedStock(product.stockLevel)) {
            badges += '<span class="badge limited">Limited Stock</span>';
        }

        return `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image-container">
                    ${badges ? `<div class="product-badges">${badges}</div>` : ''}
                    <img 
                        class="product-image" 
                        src="${product.image}" 
                        alt="${product.name}"
                        loading="lazy"
                    >
                </div>
                <div class="product-info">
                    <div class="product-brand">${product.brand}</div>
                    <h3 class="product-name">${product.name}</h3>
                    
                    <div class="product-rating">
                        ${starRating}
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    
                    <div class="product-price">
                        ${formatPrice(product.price)}
                        ${hasSavings ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
                    </div>
                    
                    <p class="product-description">${product.description}</p>
                    
                    <div class="product-actions">
                        <button class="quick-view-btn" data-product-id="${product.id}">
                            <i class="fas fa-eye"></i> Quick View
                        </button>
                        <button class="add-btn" data-product-id="${product.id}">
                            <i class="fas fa-shopping-bag"></i> Add
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render product grid with multiple products
     */
    renderProductGrid(products, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (products.length === 0) {
            container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #4A5568;">No products found.</p>';
            return;
        }

        container.innerHTML = products
            .map(product => this.renderProductCard(product))
            .join('');

        this.attachProductEventListeners();
    }

    /**
     * Attach event listeners to product cards
     */
    attachProductEventListeners() {
        // Quick View buttons
        document.querySelectorAll('.quick-view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                this.showQuickView(productId);
            });
        });

        // Add to Cart buttons
        document.querySelectorAll('.add-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                this.addToCartFromCard(productId);
            });
        });
    }

    /**
     * Show quick view modal for product
     */
    showQuickView(productId) {
        // This will be implemented in main.js with access to full product data
        const event = new CustomEvent('quickViewRequested', { detail: { productId } });
        document.dispatchEvent(event);
    }

    /**
     * Add product to cart from card
     */
    addToCartFromCard(productId) {
        const event = new CustomEvent('addToCartRequested', { detail: { productId, quantity: 1 } });
        document.dispatchEvent(event);
    }

    /**
     * Render quick view modal content
     */
    renderQuickView(product) {
        const hasSavings = product.originalPrice && product.originalPrice > product.price;
        const starRating = generateStarRating(product.rating);

        return `
            <img src="${product.image}" alt="${product.name}" class="quick-view-image" loading="lazy">
            <div class="quick-view-details">
                <h2>${product.name}</h2>
                <div class="product-brand">${product.brand}</div>
                
                <div class="product-rating">
                    ${starRating}
                    <span class="rating-count">(${product.reviews} reviews)</span>
                </div>
                
                <div class="quick-view-price">
                    ${formatPrice(product.price)}
                    ${hasSavings ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
                </div>
                
                <p>${product.description}</p>
                
                <div style="margin: var(--spacing-md) 0;">
                    <strong>Key Ingredients:</strong>
                    <div style="margin-top: 8px; display: flex; flex-wrap: wrap; gap: 6px;">
                        ${product.ingredients.map(ing => `<span style="background-color: var(--color-light-gold); padding: 4px 8px; border-radius: 3px; font-size: 0.85rem;">${ing}</span>`).join('')}
                    </div>
                </div>
                
                ${isLimitedStock(product.stockLevel) || isSellingFast(product.stockLevel) ? `
                    <div style="margin: var(--spacing-md) 0; padding: var(--spacing-sm); background-color: #FEF5E7; border-left: 4px solid var(--color-warning); color: var(--color-grey);">
                        ${isSellingFast(product.stockLevel) ? '⚡ Selling fast - only ' + product.stockLevel + ' left!' : 'Limited stock available'}
                    </div>
                ` : ''}
                
                <div class="quick-view-actions">
                    <button class="btn btn-secondary" id="quickViewClose">Close</button>
                    <button class="btn btn-primary" id="quickViewAddBtn" data-product-id="${product.id}">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    }

    /**
     * Render category section with products
     */
    renderCategory(categoryName, products) {
        const categoryId = categoryName.toLowerCase().replace(/\s+/g, '-');
        const container = document.getElementById(categoryId + 'Grid') || document.createElement('div');
        
        this.renderProductGrid(products, container.id || categoryId + 'Grid');
    }
}

export default ProductRenderer;
