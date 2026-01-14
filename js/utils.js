// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format price to British Pounds currency
 * @param {number} amount - Price amount in pounds
 * @returns {string} Formatted price string (£XX.XX)
 */
export function formatPrice(amount) {
    return `£${(amount || 0).toFixed(2)}`;
}

/**
 * Generate a unique order ID
 * @returns {string} Order ID in format ORD-XXXXX
 */
export function generateOrderId() {
    const timestamp = Date.now().toString().slice(-5);
    const random = Math.random().toString(36).substring(2, 7).toUpperCase();
    return `ORD-${timestamp}-${random}`;
}

/**
 * Calculate total savings from discounts
 * @param {Array} items - Cart items with price and originalPrice
 * @returns {number} Total savings amount
 */
export function calculateSavings(items) {
    return items.reduce((total, item) => {
        const discount = (item.originalPrice || item.price) - item.price;
        return total + (discount * item.quantity);
    }, 0);
}

/**
 * Fuzzy search algorithm for product search
 * @param {string} query - Search query
 * @param {Array} items - Array of items to search
 * @param {string} searchField - Field to search in (default: 'name')
 * @returns {Array} Matching items sorted by relevance
 */
export function fuzzySearch(query, items, searchField = 'name') {
    if (!query.trim()) return [];

    const lowerQuery = query.toLowerCase();
    const results = items
        .map(item => {
            const text = item[searchField].toLowerCase();
            
            // Exact match gets highest score
            if (text === lowerQuery) return { item, score: 1000 };
            
            // Starts with gets high score
            if (text.startsWith(lowerQuery)) return { item, score: 800 };
            
            // Contains gets medium score
            if (text.includes(lowerQuery)) return { item, score: 600 };
            
            // Fuzzy match calculation
            let score = 0;
            let queryIndex = 0;
            
            for (let i = 0; i < text.length && queryIndex < lowerQuery.length; i++) {
                if (text[i] === lowerQuery[queryIndex]) {
                    score += 10;
                    queryIndex++;
                }
            }
            
            // Only return if all query chars were found
            if (queryIndex === lowerQuery.length) {
                return { item, score };
            }
            
            return null;
        })
        .filter(result => result !== null)
        .sort((a, b) => b.score - a.score)
        .map(result => result.item);

    return results;
}

/**
 * Search products by name, brand, description, or ingredients
 * @param {string} query - Search query
 * @param {Array} products - Product database
 * @returns {Array} Matching products
 */
export function searchProducts(query, products) {
    const lowerQuery = query.toLowerCase();
    
    return products.filter(product => {
        return (
            product.name.toLowerCase().includes(lowerQuery) ||
            product.brand.toLowerCase().includes(lowerQuery) ||
            product.description.toLowerCase().includes(lowerQuery) ||
            product.ingredients.some(ing => ing.toLowerCase().includes(lowerQuery)) ||
            product.category.toLowerCase().includes(lowerQuery)
        );
    });
}

/**
 * Get product by ID
 * @param {string} productId - Product ID
 * @param {Array} products - Product database
 * @returns {Object|null} Product object or null
 */
export function getProductById(productId, products) {
    return products.find(p => p.id === productId) || null;
}

/**
 * Get products by category
 * @param {string} category - Category name
 * @param {Array} products - Product database
 * @returns {Array} Products in category
 */
export function getProductsByCategory(category, products) {
    return products.filter(p => p.category === category);
}

/**
 * Get products containing specific ingredient
 * @param {string} ingredient - Ingredient name
 * @param {Array} products - Product database
 * @returns {Array} Products with ingredient
 */
export function getProductsByIngredient(ingredient, products) {
    const lowerIngredient = ingredient.toLowerCase();
    return products.filter(p =>
        p.ingredients.some(ing => ing.toLowerCase() === lowerIngredient)
    );
}

/**
 * Format date for receipt
 * @param {Date} date - Date object
 * @returns {string} Formatted date string
 */
export function formatDate(date = new Date()) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
}

/**
 * Format time for receipt
 * @param {Date} date - Date object
 * @returns {string} Formatted time string
 */
export function formatTime(date = new Date()) {
    const options = { hour: '2-digit', minute: '2-digit' };
    return date.toLocaleTimeString('en-GB', options);
}

/**
 * Check if product has limited stock
 * @param {number} stockLevel - Stock level
 * @returns {boolean}
 */
export function isLimitedStock(stockLevel) {
    return stockLevel > 0 && stockLevel <= 20;
}

/**
 * Check if product is selling fast
 * @param {number} stockLevel - Stock level
 * @returns {boolean}
 */
export function isSellingFast(stockLevel) {
    return stockLevel > 0 && stockLevel <= 10;
}

/**
 * Generate star rating HTML
 * @param {number} rating - Rating from 0-5
 * @returns {string} HTML string with stars
 */
export function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<span class="star">★</span>';
    }
    
    if (hasHalfStar) {
        stars += '<span class="star" style="opacity: 0.5;">★</span>';
    }
    
    return stars;
}

/**
 * Calculate cart totals
 * @param {Array} items - Cart items
 * @returns {Object} Totals object {subtotal, savings, delivery, total}
 */
export function calculateCartTotals(items) {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const savings = calculateSavings(items);
    const delivery = subtotal >= 50 ? 0 : 4.50;
    const total = subtotal + delivery;
    
    return { subtotal, savings, delivery, total };
}

/**
 * Validate email format
 * @param {string} email - Email address
 * @returns {boolean}
 */
export function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate UK postcode format
 * @param {string} postcode - UK postcode
 * @returns {boolean}
 */
export function validatePostcode(postcode) {
    const postcodeRegex = /^[A-Z]{1,2}[0-9]{1,2}[A-Z]?\s?[0-9][A-Z]{2}$/i;
    return postcodeRegex.test(postcode.trim());
}

/**
 * Validate card number (basic Luhn check)
 * @param {string} cardNumber - Credit card number
 * @returns {boolean}
 */
export function validateCardNumber(cardNumber) {
    const digits = cardNumber.replace(/\D/g, '');
    
    if (digits.length < 13 || digits.length > 19) return false;
    
    let sum = 0;
    let isEven = false;
    
    for (let i = digits.length - 1; i >= 0; i--) {
        let digit = parseInt(digits[i], 10);
        
        if (isEven) {
            digit *= 2;
            if (digit > 9) digit -= 9;
        }
        
        sum += digit;
        isEven = !isEven;
    }
    
    return sum % 10 === 0;
}

/**
 * Validate expiry date (MM/YY format)
 * @param {string} expiry - Expiry date
 * @returns {boolean}
 */
export function validateExpiry(expiry) {
    const parts = expiry.split('/');
    if (parts.length !== 2) return false;
    
    const month = parseInt(parts[0], 10);
    const year = parseInt('20' + parts[1], 10);
    
    if (month < 1 || month > 12) return false;
    
    const currentDate = new Date();
    const expiryDate = new Date(year, month - 1);
    
    return expiryDate >= currentDate;
}

/**
 * Validate CVC
 * @param {string} cvc - CVC code
 * @returns {boolean}
 */
export function validateCVC(cvc) {
    return /^\d{3,4}$/.test(cvc);
}

/**
 * Download text as file
 * @param {string} content - Content to download
 * @param {string} filename - Filename
 */
export function downloadFile(content, filename = 'receipt.txt') {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

/**
 * Debounce function for search and other events
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Format cart item for receipt
 * @param {Object} item - Cart item
 * @returns {string} Formatted item string
 */
export function formatCartItemForReceipt(item) {
    return `${item.name} x${item.quantity} @ ${formatPrice(item.price)} = ${formatPrice(item.price * item.quantity)}`;
}

/**
 * Scroll to top of page
 * @param {number} duration - Animation duration in milliseconds
 */
export function scrollToTop(duration = 300) {
    const start = window.pageYOffset;
    const startTime = 'now' in window.performance ? performance.now() : new Date().getTime();
    
    const scroll = (timestamp) => {
        const elapsed = ('now' in window.performance ? performance.now() : new Date().getTime()) - startTime;
        const progress = elapsed / duration;
        
        if (progress < 1) {
            window.scrollTo(0, start * (1 - progress));
            requestAnimationFrame(scroll);
        } else {
            window.scrollTo(0, 0);
        }
    };
    
    requestAnimationFrame(scroll);
}

/**
 * Show notification toast
 * @param {string} message - Message to show
 * @param {string} type - Type: 'success', 'error', 'info', 'warning'
 * @param {number} duration - Duration in milliseconds
 */
export function showToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 16px 20px;
        background-color: ${getToastColor(type)};
        color: white;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        font-weight: 500;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

function getToastColor(type) {
    const colors = {
        success: '#48BB78',
        error: '#F56565',
        info: '#4299E1',
        warning: '#ED8936'
    };
    return colors[type] || colors.info;
}

/**
 * Add CSS animation styles to document
 */
export function initializeAnimations() {
    if (!document.getElementById('animations-style')) {
        const style = document.createElement('style');
        style.id = 'animations-style';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}
