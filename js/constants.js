// ============================================
// PRODUCT DATABASE & CONSTANTS
// ============================================

export const PRODUCT_DATABASE = [
    // CLEANSERS
    {
        id: 'p001',
        name: 'Gentle Gel Cleanser',
        brand: 'ClarityBrand',
        category: 'Cleansers',
        price: 34.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1631730486211-78e1dfc2f892?w=300&h=300&fit=crop',
        rating: 4.8,
        reviews: 324,
        description: 'Lightweight gel cleanser that removes makeup and impurities without stripping the skin.',
        ingredients: ['Water', 'Aloe Vera', 'Chamomile', 'Vitamin E'],
        stockLevel: 45,
        skinGoals: ['general', 'radiance', 'acne-clearing']
    },
    {
        id: 'p002',
        name: 'Creamy Milk Cleanse',
        brand: 'LuxeSkin',
        category: 'Cleansers',
        price: 42.50,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1596755176165-36cebbba99d5?w=300&h=300&fit=crop',
        rating: 4.9,
        reviews: 512,
        description: 'Rich, nourishing milk cleanser ideal for dry and sensitive skin types.',
        ingredients: ['Coconut Oil', 'Aloe Vera', 'Vitamin E', 'Rose Water'],
        stockLevel: 22,
        skinGoals: ['general', 'radiance', 'hydration']
    },
    {
        id: 'p003',
        name: 'Charcoal Pore Purifier',
        brand: 'PureLabs',
        category: 'Cleansers',
        price: 38.00,
        originalPrice: 48.00,
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop',
        rating: 4.6,
        reviews: 287,
        description: 'Deep-cleansing charcoal formula that detoxifies and unclogs pores.',
        ingredients: ['Activated Charcoal', 'Tea Tree Oil', 'Salicylic Acid', 'Witch Hazel'],
        stockLevel: 15,
        skinGoals: ['acne-clearing', 'general']
    },
    {
        id: 'p004',
        name: 'Hydrating Makeup Remover',
        brand: 'BeautyEssence',
        category: 'Cleansers',
        price: 28.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop',
        rating: 4.7,
        reviews: 198,
        description: 'Micellar water that gently removes makeup while hydrating the skin.',
        ingredients: ['Micellar Water', 'Hyaluronic Acid', 'Aloe Vera', 'Glycerin'],
        stockLevel: 50,
        skinGoals: ['general', 'hydration']
    },

    // TARGETED TREATMENTS
    {
        id: 'p005',
        name: 'Vitamin C Brightening Serum',
        brand: 'RadianceLux',
        category: 'Targeted Treatments',
        price: 65.99,
        originalPrice: 85.00,
        image: 'https://images.unsplash.com/photo-1599268245184-d6d80b93b011?w=300&h=300&fit=crop',
        rating: 4.9,
        reviews: 856,
        description: 'Potent vitamin C serum that brightens, evens skin tone, and boosts radiance.',
        ingredients: ['Vitamin C', 'Ferulic Acid', 'Vitamin E', 'Hyaluronic Acid'],
        stockLevel: 8,
        skinGoals: ['radiance', 'anti-aging']
    },
    {
        id: 'p006',
        name: 'Retinol Night Treatment',
        brand: 'AgeDefying',
        category: 'Targeted Treatments',
        price: 72.00,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1596755176165-36cebbba99d5?w=300&h=300&fit=crop',
        rating: 4.7,
        reviews: 643,
        description: 'Advanced retinol complex that reduces fine lines and promotes cell turnover.',
        ingredients: ['Retinol', 'Peptides', 'Bakuchiol', 'Squalane'],
        stockLevel: 12,
        skinGoals: ['anti-aging', 'radiance']
    },
    {
        id: 'p007',
        name: 'Niacinamide Pore Minimizer',
        brand: 'ClearComplex',
        category: 'Targeted Treatments',
        price: 44.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1631730486211-78e1dfc2f892?w=300&h=300&fit=crop',
        rating: 4.8,
        reviews: 521,
        description: 'Powerful niacinamide serum that refines pores and controls sebum.',
        ingredients: ['Niacinamide', 'Zinc', 'Witch Hazel', 'Salicylic Acid'],
        stockLevel: 33,
        skinGoals: ['acne-clearing', 'general']
    },
    {
        id: 'p008',
        name: 'Peptide Anti-Aging Cream',
        brand: 'TimeDefense',
        category: 'Targeted Treatments',
        price: 89.99,
        originalPrice: 110.00,
        image: 'https://images.unsplash.com/photo-1599268245184-d6d80b93b011?w=300&h=300&fit=crop',
        rating: 4.9,
        reviews: 734,
        description: 'Luxury peptide formula that firms, lifts, and reduces visible aging signs.',
        ingredients: ['Peptides', 'Collagen', 'Elastin', 'Stem Cells'],
        stockLevel: 7,
        skinGoals: ['anti-aging']
    },
    {
        id: 'p009',
        name: 'Salicylic Acid Spot Treatment',
        brand: 'ClearSkin',
        category: 'Targeted Treatments',
        price: 22.50,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop',
        rating: 4.5,
        reviews: 412,
        description: 'Fast-acting spot treatment that targets acne breakouts and congestion.',
        ingredients: ['Salicylic Acid', 'Tea Tree Oil', 'Benzoyl Peroxide', 'Sulfur'],
        stockLevel: 40,
        skinGoals: ['acne-clearing']
    },
    {
        id: 'p010',
        name: 'Hyaluronic Acid Booster',
        brand: 'HydraPlus',
        category: 'Targeted Treatments',
        price: 38.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1599268245184-d6d80b93b011?w=300&h=300&fit=crop',
        rating: 4.8,
        reviews: 678,
        description: 'Concentrated HA serum that plumps, hydrates, and smooths skin texture.',
        ingredients: ['Hyaluronic Acid', 'Glycerin', 'Aloe Vera', 'Vitamin B5'],
        stockLevel: 29,
        skinGoals: ['hydration', 'radiance']
    },

    // HYDRATION
    {
        id: 'p011',
        name: 'Ultra-Rich Moisturizer',
        brand: 'LuxeSkin',
        category: 'Hydration',
        price: 58.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300&h=300&fit=crop',
        rating: 4.9,
        reviews: 892,
        description: 'Deeply hydrating cream with ceramides and oils for intense moisture.',
        ingredients: ['Ceramides', 'Squalane', 'Hyaluronic Acid', 'Vitamin E'],
        stockLevel: 35,
        skinGoals: ['hydration', 'anti-aging']
    },
    {
        id: 'p012',
        name: 'Lightweight Hydrating Gel',
        brand: 'FreshGlow',
        category: 'Hydration',
        price: 36.50,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1596755176165-36cebbba99d5?w=300&h=300&fit=crop',
        rating: 4.7,
        reviews: 456,
        description: 'Oil-free gel moisturizer that hydrates without feeling heavy.',
        ingredients: ['Hyaluronic Acid', 'Glycerin', 'Aloe Vera', 'Green Tea'],
        stockLevel: 48,
        skinGoals: ['hydration', 'acne-clearing']
    },
    {
        id: 'p013',
        name: 'Rose Water Hydrating Mist',
        brand: 'BotanicalBliss',
        category: 'Hydration',
        price: 28.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1631730486211-78e1dfc2f892?w=300&h=300&fit=crop',
        rating: 4.6,
        reviews: 334,
        description: 'Refreshing rose water mist that hydrates and balances skin pH.',
        ingredients: ['Rose Water', 'Hyaluronic Acid', 'Witch Hazel', 'Aloe'],
        stockLevel: 62,
        skinGoals: ['hydration', 'general']
    },
    {
        id: 'p014',
        name: 'Overnight Recovery Mask',
        brand: 'NightLux',
        category: 'Hydration',
        price: 48.00,
        originalPrice: 62.00,
        image: 'https://images.unsplash.com/photo-1599268245184-d6d80b93b011?w=300&h=300&fit=crop',
        rating: 4.8,
        reviews: 523,
        description: 'Rich sleep mask that deeply hydrates and repairs overnight.',
        ingredients: ['Squalane', 'Peptides', 'Hyaluronic Acid', 'Ceramides'],
        stockLevel: 19,
        skinGoals: ['hydration', 'anti-aging']
    },

    // SPF PROTECTION
    {
        id: 'p015',
        name: 'Invisible SPF 50 Sunscreen',
        brand: 'SunShield',
        category: 'SPF',
        price: 42.00,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eab?w=300&h=300&fit=crop',
        rating: 4.8,
        reviews: 612,
        description: 'Lightweight, invisible SPF 50+ that provides broad-spectrum protection.',
        ingredients: ['Zinc Oxide', 'Titanium Dioxide', 'Hyaluronic Acid', 'Aloe Vera'],
        stockLevel: 44,
        skinGoals: ['general', 'anti-aging']
    },
    {
        id: 'p016',
        name: 'Tinted SPF 45 Foundation',
        brand: 'GlowShade',
        category: 'SPF',
        price: 52.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1596755176165-36cebbba99d5?w=300&h=300&fit=crop',
        rating: 4.7,
        reviews: 478,
        description: 'Multitasking tinted sunscreen with light coverage and natural finish.',
        ingredients: ['Zinc Oxide', 'Iron Oxides', 'Hyaluronic Acid', 'Vitamin E'],
        stockLevel: 26,
        skinGoals: ['general', 'radiance']
    },
    {
        id: 'p017',
        name: 'Mineral Powder SPF 40',
        brand: 'PureDefense',
        category: 'SPF',
        price: 35.00,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1631730486211-78e1dfc2f892?w=300&h=300&fit=crop',
        rating: 4.6,
        reviews: 321,
        description: 'Lightweight powder sunscreen for touch-ups and reapplication.',
        ingredients: ['Titanium Dioxide', 'Iron Oxides', 'Mica', 'Silica'],
        stockLevel: 55,
        skinGoals: ['general', 'acne-clearing']
    },
    {
        id: 'p018',
        name: 'SPF 30 Face & Neck',
        brand: 'DailyDefend',
        category: 'SPF',
        price: 38.99,
        originalPrice: 49.99,
        image: 'https://images.unsplash.com/photo-1599268245184-d6d80b93b011?w=300&h=300&fit=crop',
        rating: 4.7,
        reviews: 389,
        description: 'Hydrating SPF 30 designed specifically for face and neck areas.',
        ingredients: ['Avobenzone', 'Octocrylene', 'Hyaluronic Acid', 'Vitamin E'],
        stockLevel: 37,
        skinGoals: ['general']
    },

    // BODY CARE
    {
        id: 'p019',
        name: 'Luxe Body Lotion',
        brand: 'BodyGlow',
        category: 'Body Care',
        price: 44.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop',
        rating: 4.7,
        reviews: 267,
        description: 'Rich, indulgent body lotion with premium botanical extracts.',
        ingredients: ['Shea Butter', 'Coconut Oil', 'Vitamin E', 'Rose Extract'],
        stockLevel: 51,
        skinGoals: ['hydration']
    },
    {
        id: 'p020',
        name: 'Exfoliating Body Scrub',
        brand: 'SkinRenewal',
        category: 'Body Care',
        price: 32.00,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300&h=300&fit=crop',
        rating: 4.5,
        reviews: 198,
        description: 'Gentle exfoliating scrub that removes dead skin and softens texture.',
        ingredients: ['Sugar', 'Coconut Oil', 'Almond Oil', 'Vanilla'],
        stockLevel: 38,
        skinGoals: ['radiance']
    },
    {
        id: 'p021',
        name: 'Anti-Cellulite Serum',
        brand: 'SlimLuxe',
        category: 'Body Care',
        price: 55.99,
        originalPrice: 70.00,
        image: 'https://images.unsplash.com/photo-1596755176165-36cebbba99d5?w=300&h=300&fit=crop',
        rating: 4.6,
        reviews: 234,
        description: 'Advanced serum targeting the appearance of cellulite and skin texture.',
        ingredients: ['Caffeine', 'Retinol', 'Peptides', 'Ginger Extract'],
        stockLevel: 13,
        skinGoals: ['general']
    },
    {
        id: 'p022',
        name: 'Silky Dry Oil Body Spray',
        brand: 'BodyShimmer',
        category: 'Body Care',
        price: 38.00,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1631730486211-78e1dfc2f892?w=300&h=300&fit=crop',
        rating: 4.8,
        reviews: 445,
        description: 'Lightweight dry oil that adds shine and moisturizes the body.',
        ingredients: ['Argan Oil', 'Jojoba Oil', 'Gold Shimmer', 'Vitamin E'],
        stockLevel: 47,
        skinGoals: ['hydration', 'radiance']
    },

    // GLOW KITS & SETS
    {
        id: 'p023',
        name: 'Ultimate Anti-Aging Bundle',
        brand: 'TimeLuxe',
        category: 'Glow Kits',
        price: 185.00,
        originalPrice: 245.00,
        image: 'https://images.unsplash.com/photo-1599268245184-d6d80b93b011?w=300&h=300&fit=crop',
        rating: 4.9,
        reviews: 521,
        description: '5-piece anti-aging set with serums, cream, and eye treatment.',
        ingredients: ['Retinol', 'Peptides', 'Hyaluronic Acid', 'Vitamin C'],
        stockLevel: 9,
        skinGoals: ['anti-aging']
    },
    {
        id: 'p024',
        name: 'Radiance Starter Set',
        brand: 'GlowEssentials',
        category: 'Glow Kits',
        price: 89.99,
        originalPrice: 125.00,
        image: 'https://images.unsplash.com/photo-1596755176165-36cebbba99d5?w=300&h=300&fit=crop',
        rating: 4.7,
        reviews: 678,
        description: '4-step radiance kit: cleanser, serum, moisturizer, and mask.',
        ingredients: ['Vitamin C', 'Hyaluronic Acid', 'Niacinamide', 'Rose Water'],
        stockLevel: 22,
        skinGoals: ['radiance', 'general']
    },
    {
        id: 'p025',
        name: 'Acne-Clear System',
        brand: 'ClearPath',
        category: 'Glow Kits',
        price: 78.50,
        originalPrice: 105.00,
        image: 'https://images.unsplash.com/photo-1631730486211-78e1dfc2f892?w=300&h=300&fit=crop',
        rating: 4.6,
        reviews: 412,
        description: '3-step acne-fighting system with cleanser, toner, and treatment.',
        ingredients: ['Salicylic Acid', 'Tea Tree Oil', 'Niacinamide', 'Zinc'],
        stockLevel: 31,
        skinGoals: ['acne-clearing']
    },
    {
        id: 'p026',
        name: 'Hydration Deluxe Trio',
        brand: 'HydraLux',
        category: 'Glow Kits',
        price: 124.99,
        originalPrice: 160.00,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300&h=300&fit=crop',
        rating: 4.8,
        reviews: 534,
        description: 'Intensive hydration set with serum, moisturizer, and facial oil.',
        ingredients: ['Hyaluronic Acid', 'Squalane', 'Glycerin', 'Vitamin E'],
        stockLevel: 18,
        skinGoals: ['hydration', 'anti-aging']
    },
    {
        id: 'p027',
        name: 'Luxury Evening Ritual Set',
        brand: 'NightGlow',
        category: 'Glow Kits',
        price: 156.00,
        originalPrice: 210.00,
        image: 'https://images.unsplash.com/photo-1599268245184-d6d80b93b011?w=300&h=300&fit=crop',
        rating: 4.9,
        reviews: 723,
        description: '5-piece nighttime skincare routine for repair and rejuvenation.',
        ingredients: ['Retinol', 'Bakuchiol', 'Peptides', 'Squalane'],
        stockLevel: 11,
        skinGoals: ['anti-aging', 'radiance']
    },
    {
        id: 'p028',
        name: 'Complete Skincare Starter',
        brand: 'Beginning',
        category: 'Glow Kits',
        price: 95.00,
        originalPrice: 130.00,
        image: 'https://images.unsplash.com/photo-1596755176165-36cebbba99d5?w=300&h=300&fit=crop',
        rating: 4.7,
        reviews: 345,
        description: '6-piece complete skincare set for all skin types and concerns.',
        ingredients: ['Hyaluronic Acid', 'Vitamin C', 'Retinol', 'Niacinamide'],
        stockLevel: 25,
        skinGoals: ['general', 'radiance', 'hydration']
    },
    {
        id: 'p029',
        name: 'Weekly Maintenance Kit',
        brand: 'RefreshRoutine',
        category: 'Glow Kits',
        price: 68.00,
        originalPrice: 90.00,
        image: 'https://images.unsplash.com/photo-1631730486211-78e1dfc2f892?w=300&h=300&fit=crop',
        rating: 4.5,
        reviews: 267,
        description: '4-piece weekly skincare boost with treatments and masks.',
        ingredients: ['Hyaluronic Acid', 'Clay', 'Honey', 'Vitamin E'],
        stockLevel: 40,
        skinGoals: ['general', 'radiance']
    },
    {
        id: 'p030',
        name: 'Travel-Size Beauty Edit',
        brand: 'MiniGlow',
        category: 'Glow Kits',
        price: 49.99,
        originalPrice: 65.00,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300&h=300&fit=crop',
        rating: 4.8,
        reviews: 421,
        description: 'TSA-approved mini set perfect for travel and on-the-go skincare.',
        ingredients: ['Vitamin C', 'Retinol', 'Hyaluronic Acid', 'SPF'],
        stockLevel: 58,
        skinGoals: ['general', 'radiance']
    }
];

// ============================================
// INGREDIENT LIBRARY DATA
// ============================================

export const INGREDIENT_LIBRARY = {
    'Vitamin C': {
        description: 'A powerful antidote to aging, Vitamin C brightens skin, evens tone, and boosts collagen production.',
        benefits: ['Brightening', 'Antioxidant', 'Anti-Aging']
    },
    'Hyaluronic Acid': {
        description: 'A hydration powerhouse that holds up to 1000x its weight in water, plumping skin and smoothing lines.',
        benefits: ['Hydration', 'Plumping', 'Smoothing']
    },
    'Retinol': {
        description: 'Gold-standard anti-aging ingredient that reduces fine lines, improves texture, and boosts radiance.',
        benefits: ['Anti-Aging', 'Texture', 'Radiance']
    },
    'Niacinamide': {
        description: 'Versatile vitamin B3 derivative that strengthens skin barrier, minimizes pores, and controls oil.',
        benefits: ['Pore-Minimizing', 'Oil-Control', 'Barrier Support']
    },
    'Peptides': {
        description: 'Amino acid chains that boost collagen, firm skin, and improve elasticity for youthful appearance.',
        benefits: ['Firming', 'Anti-Aging', 'Elasticity']
    },
    'Salicylic Acid': {
        description: 'Beta hydroxy acid (BHA) that exfoliates pores, clears acne, and prevents breakouts.',
        benefits: ['Acne-Fighting', 'Pore-Clearing', 'Exfoliating']
    },
    'Aloe Vera': {
        description: 'Soothing succulent extract that hydrates, calms irritation, and promotes healing.',
        benefits: ['Soothing', 'Hydrating', 'Healing']
    },
    'Squalane': {
        description: 'Lightweight plant-derived oil that mimics skin\'s natural oils, hydrating without feeling heavy.',
        benefits: ['Hydrating', 'Non-comedogenic', 'Balancing']
    },
    'Tea Tree Oil': {
        description: 'Natural antiseptic oil from Australia that targets acne, reduces inflammation, and fights bacteria.',
        benefits: ['Acne-Fighting', 'Antibacterial', 'Anti-Inflammatory']
    },
    'Vitamin E': {
        description: 'Fat-soluble antioxidant that protects skin from damage and keeps it nourished and soft.',
        benefits: ['Antioxidant', 'Protective', 'Nourishing']
    }
};

// ============================================
// ROUTINE BUILDER DATA
// ============================================

export const ROUTINE_RECOMMENDATIONS = {
    'anti-aging': {
        name: 'Anti-Aging Power Routine',
        description: 'Target fine lines and restore youthful firmness',
        products: ['p006', 'p008', 'p005'] // Retinol Night Treatment, Peptide Anti-Aging Cream, Vitamin C Serum
    },
    'radiance': {
        name: 'Glow-Boosting Routine',
        description: 'Brighten and achieve luminous, radiant skin',
        products: ['p005', 'p011', 'p002'] // Vitamin C Serum, Ultra-Rich Moisturizer, Creamy Milk Cleanse
    },
    'acne-clearing': {
        name: 'Clear Skin Routine',
        description: 'Combat breakouts and achieve clear complexion',
        products: ['p003', 'p007', 'p009'] // Charcoal Pore Purifier, Niacinamide Pore Minimizer, Salicylic Acid Spot Treatment
    },
    'hydration': {
        name: 'Deep Hydration Routine',
        description: 'Quench your skin\'s thirst and boost moisture',
        products: ['p010', 'p011', 'p013'] // Hyaluronic Acid Booster, Ultra-Rich Moisturizer, Rose Water Hydrating Mist
    }
};
