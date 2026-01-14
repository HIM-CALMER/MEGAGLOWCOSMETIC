// ============================================
// MEGAGLOW COSMETIC - MAIN APPLICATION
// ============================================

import { PRODUCT_DATABASE, INGREDIENT_LIBRARY, ROUTINE_RECOMMENDATIONS } from './constants.js';
import {
    formatPrice,
    fuzzySearch,
    searchProducts,
    getProductById,
    getProductsByCategory,
    getProductsByIngredient,
    debounce,
    initializeAnimations,
    showToast
} from './utils.js';
import ShoppingCart from './cart.js';
import ProductRenderer from './renderer.js';
import Checkout from './checkout.js';

// ============================================
// APPLICATION STATE
// ============================================

const app = {
    cart: null,
    renderer: null,
    checkout: null,
    currentSearchResults: [],

    /**
     * Initialize the application
     */
    async init() {
        console.log('🌟 Initializing MegaGlow Cosmetic Platform...');

        // Initialize animations
        initializeAnimations();

        // Initialize modules
        this.cart = new ShoppingCart();
        this.renderer = new ProductRenderer(this.cart);
        this.checkout = new Checkout(this.cart);

        // Render products
        this.renderAllProducts();

        // Setup event listeners
        this.setupEventListeners();

        // Setup search
        this.setupSearch();

        // Setup routine builder
        this.setupRoutineBuilder();

        // Setup ingredient library
        this.setupIngredientLibrary();

        // Setup navigation
        this.setupNavigation();

        console.log('✨ MegaGlow Cosmetic is ready!');
    },

    /**
     * Render all products by category
     */
    renderAllProducts() {
        const categories = [
            { name: 'Cleansers', id: 'cleanserGrid' },
            { name: 'Targeted Treatments', id: 'treatmentGrid' },
            { name: 'Hydration', id: 'hydrationGrid' },
            { name: 'SPF', id: 'spfGrid' },
            { name: 'Body Care', id: 'bodycareGrid' },
            { name: 'Glow Kits', id: 'glowkitsGrid' }
        ];

        categories.forEach(category => {
            const products = getProductsByCategory(category.name, PRODUCT_DATABASE);
            this.renderer.renderProductGrid(products, category.id);
        });
    },

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Cart toggle
        const cartToggle = document.getElementById('cartToggle');
        const cartDrawer = document.getElementById('cartDrawer');
        const closeCart = document.getElementById('closeCart');
        const bottomCartBtn = document.getElementById('bottomCartBtn');

        cartToggle.addEventListener('click', () => {
            cartDrawer.classList.add('active');
        });

        closeCart.addEventListener('click', () => {
            cartDrawer.classList.remove('active');
        });

        bottomCartBtn.addEventListener('click', () => {
            cartDrawer.classList.add('active');
        });

        // Close cart on background click
        cartDrawer.addEventListener('click', (e) => {
            if (e.target === cartDrawer) {
                cartDrawer.classList.remove('active');
            }
        });

        // Add to cart event listener
        document.addEventListener('addToCartRequested', (e) => {
            const { productId, quantity } = e.detail;
            const product = getProductById(productId, PRODUCT_DATABASE);
            if (product) {
                this.cart.addProduct(product, quantity);
                showToast(`✨ ${product.name} added to cart!`, 'success');
            }
        });

        // Quick view event listener
        document.addEventListener('quickViewRequested', (e) => {
            const { productId } = e.detail;
            this.showQuickView(productId);
        });
    },

    /**
     * Setup search functionality
     */
    setupSearch() {
        const searchInput = document.getElementById('globalSearch');
        const searchBtn = document.querySelector('.search-btn');

        const performSearch = debounce(() => {
            const query = searchInput.value.trim();

            if (!query) {
                document.getElementById('searchResults').classList.add('hidden');
                return;
            }

            // Use fuzzy search for better results
            const fuzzyResults = fuzzySearch(query, PRODUCT_DATABASE, 'name');
            const additionalResults = searchProducts(query, PRODUCT_DATABASE);

            // Combine and deduplicate results
            const combined = [...fuzzyResults, ...additionalResults];
            this.currentSearchResults = Array.from(
                new Map(combined.map(item => [item.id, item])).values()
            );

            this.displaySearchResults();
        }, 300);

        searchInput.addEventListener('input', performSearch);
        searchBtn.addEventListener('click', performSearch);

        // Clear search on escape
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                searchInput.value = '';
                document.getElementById('searchResults').classList.add('hidden');
            }
        });
    },

    /**
     * Display search results
     */
    displaySearchResults() {
        const searchResults = document.getElementById('searchResults');
        const searchResultsGrid = document.getElementById('searchResultsGrid');

        if (this.currentSearchResults.length === 0) {
            searchResultsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #4A5568;">No products found. Try another search.</p>';
        } else {
            this.renderer.renderProductGrid(this.currentSearchResults, 'searchResultsGrid');
        }

        searchResults.classList.remove('hidden');
        document.getElementById('searchResultsGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });
    },

    /**
     * Setup routine builder
     */
    setupRoutineBuilder() {
        const routineGoals = document.querySelectorAll('.routine-card');
        const routineBundle = document.getElementById('routineBundle');
        const bundleProducts = document.getElementById('bundleProducts');
        const bundlePrice = document.getElementById('bundlePrice');
        const addBundleBtn = document.getElementById('addBundleBtn');

        routineGoals.forEach(card => {
            card.addEventListener('click', () => {
                // Remove active from all cards
                routineGoals.forEach(c => c.classList.remove('active'));

                // Add active to clicked card
                card.classList.add('active');

                // Get the selected goal
                const goal = card.dataset.goal;
                const recommendation = ROUTINE_RECOMMENDATIONS[goal];

                if (recommendation) {
                    // Get products for this routine
                    const routineProducts = recommendation.products
                        .map(productId => getProductById(productId, PRODUCT_DATABASE))
                        .filter(p => p !== null);

                    // Calculate bundle price
                    const bundleTotal = routineProducts.reduce((sum, p) => sum + p.price, 0);
                    const bundleSavings = routineProducts.reduce((sum, p) => {
                        return sum + ((p.originalPrice || p.price) - p.price);
                    }, 0);

                    // Render bundle products
                    bundleProducts.innerHTML = routineProducts
                        .map(product => this.renderer.renderProductCard(product))
                        .join('');

                    // Update bundle price
                    bundlePrice.innerHTML = `
                        <span>${formatPrice(bundleTotal)}</span>
                        ${bundleSavings > 0 ? `<span style="font-size: 0.85rem; color: var(--color-success); margin-left: 12px;">Save ${formatPrice(bundleSavings)}</span>` : ''}
                    `;

                    // Show bundle
                    routineBundle.classList.remove('hidden');

                    // Re-attach event listeners
                    this.renderer.attachProductEventListeners();

                    // Setup bundle add button
                    addBundleBtn.onclick = () => {
                        routineProducts.forEach(product => {
                            this.cart.addProduct(product, 1);
                        });
                        showToast(`🌟 ${recommendation.name} added to cart!`, 'success');
                    };
                }
            });
        });
    },

    /**
     * Setup ingredient library
     */
    setupIngredientLibrary() {
        const ingredientsShowcase = document.getElementById('ingredientsShowcase');
        const ingredientResults = document.getElementById('ingredientResults');

        // Create ingredient buttons
        ingredientsShowcase.innerHTML = Object.keys(INGREDIENT_LIBRARY)
            .map(ingredient => `
                <button class="ingredient-btn" data-ingredient="${ingredient}">
                    <h4>${ingredient}</h4>
                    <p>${INGREDIENT_LIBRARY[ingredient].benefits[0]}</p>
                </button>
            `)
            .join('');

        // Attach event listeners
        document.querySelectorAll('.ingredient-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const ingredient = btn.dataset.ingredient;
                this.showIngredientResults(ingredient);

                // Update active state
                document.querySelectorAll('.ingredient-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    },

    /**
     * Show ingredient results
     */
    showIngredientResults(ingredient) {
        const ingredientData = INGREDIENT_LIBRARY[ingredient];
        const products = getProductsByIngredient(ingredient, PRODUCT_DATABASE);
        const ingredientResults = document.getElementById('ingredientResults');
        const ingredientTitle = document.getElementById('ingredientTitle');
        const ingredientDescription = document.getElementById('ingredientDescription');

        ingredientTitle.textContent = ingredient;
        ingredientDescription.textContent = ingredientData.description;

        this.renderer.renderProductGrid(products, 'ingredientProductsGrid');
        ingredientResults.classList.remove('hidden');
        ingredientResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },

    /**
     * Show quick view modal
     */
    showQuickView(productId) {
        const product = getProductById(productId, PRODUCT_DATABASE);
        if (!product) return;

        const quickViewModal = document.getElementById('quickViewModal');
        const quickViewBody = document.getElementById('quickViewBody');

        quickViewBody.innerHTML = this.renderer.renderQuickView(product);
        quickViewModal.classList.add('active');

        // Attach event listeners
        const quickViewAddBtn = document.getElementById('quickViewAddBtn');
        quickViewAddBtn.addEventListener('click', () => {
            this.cart.addProduct(product, 1);
            showToast(`✨ ${product.name} added to cart!`, 'success');
            quickViewModal.classList.remove('active');
        });
    },

    /**
     * Setup navigation
     */
    setupNavigation() {
        const menuToggle = document.getElementById('menuToggle');
        const megaMenu = document.getElementById('megaMenu');
        const megaMenuItems = document.querySelectorAll('.mega-menu-content .menu-item');

        // Toggle mega menu on mobile
        menuToggle.addEventListener('click', () => {
            megaMenu.classList.toggle('active');
        });

        // Close menu when item clicked
        megaMenuItems.forEach(item => {
            item.addEventListener('click', () => {
                megaMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar')) {
                megaMenu.classList.remove('active');
            }
        });

        // Bottom nav active state
        const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
        window.addEventListener('scroll', () => {
            let current = '';

            document.querySelectorAll('[id]').forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });

            bottomNavItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href')?.includes(current)) {
                    item.classList.add('active');
                }
            });
        });
    }
};

// ============================================
// START APPLICATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

// Make checkout object globally accessible for HTML onclick handlers
window.checkout = new Checkout(null); // Will be replaced after app init

// Override with the real checkout object when app is ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        window.checkout = app.checkout;
    }, 100);
});
