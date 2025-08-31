export interface ProductConfig {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  path: string;
  mockupPath: string;
  description: string;
  price: string;
  salePrice?: string;
  image: string;
  color: string;
  tags: string[];
  popular: boolean;
  icon: string;
  inStock: boolean;
  stockCount?: number;
  variants?: ProductVariant[];
  specifications: ProductSpec[];
  reviews?: ProductReview[];
  rating?: number;
  reviewCount?: number;
}

export interface ProductVariant {
  id: string;
  name: string;
  price: string;
  image?: string;
  inStock: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface CategoryConfig {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  path: string;
  subcategories: ProductConfig[];
}

export const productCategories: CategoryConfig[] = [
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Personalized everyday items',
    icon: '🎨',
    color: 'from-blue-500 to-purple-600',
    path: '/products/accessories',
    subcategories: [
      {
        id: 'phone-case',
        name: 'Phone Case',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/products/accessories/phone-case',
        mockupPath: '/mockup/accessories/phone-case',
        description: 'Custom phone cases for iPhone and Android with premium protection and style. Made from high-quality materials with perfect fit.',
        price: '$15.99',
        salePrice: '$12.99',
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop&auto=format',
        color: 'bg-blue-500',
        tags: ['Phone', 'Case', 'Protection', 'Custom'],
        popular: true,
        icon: '📱',
        inStock: true,
        stockCount: 150,
        variants: [
          { id: 'iphone-15', name: 'iPhone 15', price: '$15.99', inStock: true },
          { id: 'iphone-14', name: 'iPhone 14', price: '$15.99', inStock: true },
          { id: 'samsung-s23', name: 'Samsung S23', price: '$15.99', inStock: true },
          { id: 'google-pixel', name: 'Google Pixel', price: '$15.99', inStock: false }
        ],
        specifications: [
          { label: 'Material', value: 'Premium TPU + Polycarbonate' },
          { label: 'Protection', value: 'Military Grade Drop Protection' },
          { label: 'Compatibility', value: 'iPhone 15/14/13, Samsung S23/S22' },
          { label: 'Warranty', value: '1 Year Limited Warranty' },
          { label: 'Print Method', value: 'High-Resolution UV Printing' }
        ],
        rating: 4.8,
        reviewCount: 234
      },
      {
        id: 'mug',
        name: 'Coffee Mug',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/products/accessories/mug',
        mockupPath: '/mockup/accessories/mug',
        description: 'Ceramic mugs with your custom design. Perfect for coffee, tea, or any hot beverage. Dishwasher and microwave safe.',
        price: '$12.99',
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop&auto=format',
        color: 'bg-orange-500',
        tags: ['Mug', 'Coffee', 'Ceramic', 'Kitchen'],
        popular: true,
        icon: '☕',
        inStock: true,
        stockCount: 89,
        variants: [
          { id: '11oz-standard', name: '11oz Standard', price: '$12.99', inStock: true },
          { id: '15oz-large', name: '15oz Large', price: '$14.99', inStock: true },
          { id: 'travel-mug', name: 'Travel Mug', price: '$18.99', inStock: false }
        ],
        specifications: [
          { label: 'Material', value: 'High-Quality Ceramic' },
          { label: 'Capacity', value: '11oz (325ml)' },
          { label: 'Safe For', value: 'Dishwasher & Microwave' },
          { label: 'Print Method', value: 'Sublimation Printing' },
          { label: 'Care', value: 'Hand Wash Recommended' }
        ],
        rating: 4.6,
        reviewCount: 156
      },
      {
        id: 'magnet',
        name: 'Refrigerator Magnet',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/products/accessories/magnet',
        mockupPath: '/mockup/accessories/magnet',
        description: 'High-quality magnetic designs that stick to any metal surface. Perfect for fridges, lockers, or magnetic boards.',
        price: '$4.99',
        image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=400&h=400&fit=crop&auto=format',
        color: 'bg-red-500',
        tags: ['Magnet', 'Fridge', 'Decal', 'Decor'],
        popular: false,
        icon: '🧲',
        inStock: true,
        stockCount: 300,
        variants: [
          { id: '2x3', name: '2" x 3"', price: '$4.99', inStock: true },
          { id: '3x4', name: '3" x 4"', price: '$6.99', inStock: true },
          { id: 'round-3', name: '3" Round', price: '$5.99', inStock: true }
        ],
        specifications: [
          { label: 'Material', value: 'Flexible Magnetic Vinyl' },
          { label: 'Thickness', value: '30mil (0.76mm)' },
          { label: 'Adhesive', value: 'Strong Magnetic Backing' },
          { label: 'Print Method', value: 'Digital UV Printing' },
          { label: 'Durability', value: 'Indoor Use, Waterproof' }
        ],
        rating: 4.4,
        reviewCount: 89
      },
      {
        id: 'coaster',
        name: 'Cork Coaster',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/products/accessories/coasters',
        mockupPath: '/mockup/accessories/coasters',
        description: 'Protect surfaces with style using our absorbent cork coasters. Set of 4 with your custom design.',
        price: '$8.99',
        image: 'https://images.unsplash.com/photo-1574085733277-851d9d856a5a?w=400&h=400&fit=crop&auto=format',
        color: 'bg-amber-500',
        tags: ['Coaster', 'Cork', 'Protection', 'Set'],
        popular: false,
        icon: '🪵',
        inStock: true,
        stockCount: 75,
        variants: [
          { id: 'set-4', name: 'Set of 4', price: '$8.99', inStock: true },
          { id: 'set-6', name: 'Set of 6', price: '$12.99', inStock: true },
          { id: 'single', name: 'Single Coaster', price: '$3.99', inStock: false }
        ],
        specifications: [
          { label: 'Material', value: 'Natural Cork with Cork Backing' },
          { label: 'Size', value: '4" x 4" (10cm x 10cm)' },
          { label: 'Thickness', value: '0.2" (5mm)' },
          { label: 'Absorbency', value: 'High - Protects Surfaces' },
          { label: 'Quantity', value: 'Set of 4 Coasters' }
        ],
        rating: 4.7,
        reviewCount: 67
      },
      {
        id: 'tote-bag',
        name: 'Canvas Tote Bag',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/products/accessories/tote-bag',
        mockupPath: '/mockup/accessories/tote-bag',
        description: 'Eco-friendly canvas tote bags perfect for shopping, beach trips, or daily use. Sturdy and stylish.',
        price: '$18.99',
        salePrice: '$15.99',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&auto=format',
        color: 'bg-green-500',
        tags: ['Tote', 'Canvas', 'Eco-friendly', 'Reusable'],
        popular: false,
        icon: '👜',
        inStock: true,
        stockCount: 45,
        variants: [
          { id: 'small', name: 'Small (13" x 13")', price: '$15.99', inStock: true },
          { id: 'medium', name: 'Medium (15" x 16")', price: '$18.99', inStock: true },
          { id: 'large', name: 'Large (18" x 18")', price: '$22.99', inStock: false }
        ],
        specifications: [
          { label: 'Material', value: '12oz Cotton Canvas' },
          { label: 'Size', value: '15" x 16" (38cm x 41cm)' },
          { label: 'Handles', value: '22" Long Reinforced Handles' },
          { label: 'Capacity', value: 'Up to 30lbs (13.6kg)' },
          { label: 'Care', value: 'Machine Washable' }
        ],
        rating: 4.9,
        reviewCount: 203
      },
      {
        id: 'notebook',
        name: 'Spiral Notebook',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/products/accessories/notebook',
        mockupPath: '/mockup/accessories/notebook',
        description: 'Personalized spiral notebooks perfect for notes, sketches, or journaling. 100 pages of high-quality paper.',
        price: '$9.99',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop&auto=format',
        color: 'bg-purple-500',
        tags: ['Notebook', 'Spiral', 'Paper', 'Writing'],
        popular: false,
        icon: '📓',
        inStock: true,
        stockCount: 120,
        variants: [
          { id: 'a5', name: 'A5 (5.8" x 8.3")', price: '$9.99', inStock: true },
          { id: 'b5', name: 'B5 (6.9" x 9.8")', price: '$11.99', inStock: true },
          { id: 'pocket', name: 'Pocket (3.5" x 5.5")', price: '$7.99', inStock: true }
        ],
        specifications: [
          { label: 'Size', value: 'A5 (5.8" x 8.3")' },
          { label: 'Pages', value: '100 Pages (50 Sheets)' },
          { label: 'Paper Type', value: '80gsm Lined Paper' },
          { label: 'Binding', value: 'Wire-O Spiral Binding' },
          { label: 'Cover', value: '200gsm Cardstock' }
        ],
        rating: 4.5,
        reviewCount: 98
      },
      {
        id: 'pinback-button',
        name: 'Pinback Button',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/products/accessories/pinback-button',
        mockupPath: '/mockup/accessories/pinback-button',
        description: 'Collectible pin designs with strong butterfly clutch backing. Perfect for jackets, bags, or display.',
        price: '$3.99',
        image: '🖇️',
        color: 'bg-pink-500',
        tags: ['Pin', 'Button', 'Collectible', 'Badge'],
        popular: false,
        icon: '🖇️',
        inStock: true,
        stockCount: 500,
        variants: [
          { id: '1.25', name: '1.25" Diameter', price: '$3.99', inStock: true },
          { id: '1.5', name: '1.5" Diameter', price: '$4.99', inStock: true },
          { id: '2.25', name: '2.25" Diameter', price: '$6.99', inStock: true },
          { id: '3', name: '3" Diameter', price: '$8.99', inStock: false }
        ],
        specifications: [
          { label: 'Size', value: '1.25" (32mm) Diameter' },
          { label: 'Material', value: 'Metal with Soft Enamel' },
          { label: 'Backing', value: 'Butterfly Clutch Pin' },
          { label: 'Thickness', value: '1.5mm' },
          { label: 'Packaging', value: 'Individual Plastic Case' }
        ],
        rating: 4.3,
        reviewCount: 45
      }
    ]
  },
  {
    id: 'apparel',
    name: 'Apparel',
    description: 'Clothing and wearable items',
    icon: '👕',
    color: 'from-purple-500 to-pink-600',
    path: '/products/apparel',
    subcategories: [
      {
        id: 't-shirt',
        name: 'Classic T-Shirt',
        category: 'Apparel',
        categoryId: 'apparel',
        path: '/products/apparel/t-shirt',
        mockupPath: '/mockup/apparel/t-shirt',
        description: 'Premium cotton t-shirts with comfortable fit and durable construction. Perfect for casual wear or custom designs.',
        price: '$24.99',
        salePrice: '$19.99',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&auto=format',
        color: 'bg-indigo-500',
        tags: ['T-Shirt', 'Cotton', 'Casual', 'Comfortable'],
        popular: true,
        icon: '👕',
        inStock: true,
        stockCount: 200,
        variants: [
          { id: 's', name: 'Small', price: '$24.99', inStock: true },
          { id: 'm', name: 'Medium', price: '$24.99', inStock: true },
          { id: 'l', name: 'Large', price: '$24.99', inStock: true },
          { id: 'xl', name: 'XL', price: '$26.99', inStock: true },
          { id: 'xxl', name: 'XXL', price: '$28.99', inStock: false }
        ],
        specifications: [
          { label: 'Material', value: '100% Ring-Spun Cotton' },
          { label: 'Weight', value: '5.3oz (150gsm)' },
          { label: 'Fit', value: 'Regular Fit' },
          { label: 'Neck', value: 'Crew Neck' },
          { label: 'Care', value: 'Machine Wash Cold' }
        ],
        rating: 4.7,
        reviewCount: 342
      },
      {
        id: 'hoodie',
        name: 'Pullover Hoodie',
        category: 'Apparel',
        categoryId: 'apparel',
        path: '/products/apparel/hoodie',
        mockupPath: '/mockup/apparel/hoodie',
        description: 'Comfortable fleece hoodies perfect for cooler weather. Features kangaroo pocket and adjustable drawstring hood.',
        price: '$39.99',
        salePrice: '$34.99',
        image: '🧥',
        color: 'bg-gray-600',
        tags: ['Hoodie', 'Fleece', 'Warm', 'Comfortable'],
        popular: true,
        icon: '🧥',
        inStock: true,
        stockCount: 85,
        variants: [
          { id: 's', name: 'Small', price: '$39.99', inStock: true },
          { id: 'm', name: 'Medium', price: '$39.99', inStock: true },
          { id: 'l', name: 'Large', price: '$39.99', inStock: true },
          { id: 'xl', name: 'XL', price: '$41.99', inStock: true },
          { id: 'xxl', name: 'XXL', price: '$43.99', inStock: false }
        ],
        specifications: [
          { label: 'Material', value: '80% Cotton, 20% Polyester Fleece' },
          { label: 'Weight', value: '8.5oz (241gsm)' },
          { label: 'Fit', value: 'Regular Fit' },
          { label: 'Features', value: 'Kangaroo Pocket, Drawstring Hood' },
          { label: 'Care', value: 'Machine Wash Cold' }
        ],
        rating: 4.9,
        reviewCount: 278
      },
      {
        id: 'sweatshirt',
        name: 'Crewneck Sweatshirt',
        category: 'Apparel',
        categoryId: 'apparel',
        path: '/products/apparel/sweatshirt',
        mockupPath: '/mockup/apparel/sweatshirt',
        description: 'Soft crewneck sweatshirts made from premium cotton blend. Perfect for layering or standalone wear.',
        price: '$34.99',
        image: '👔',
        color: 'bg-blue-600',
        tags: ['Sweatshirt', 'Crewneck', 'Comfortable', 'Layering'],
        popular: false,
        icon: '👔',
        inStock: true,
        stockCount: 65,
        variants: [
          { id: 's', name: 'Small', price: '$34.99', inStock: true },
          { id: 'm', name: 'Medium', price: '$34.99', inStock: true },
          { id: 'l', name: 'Large', price: '$34.99', inStock: true },
          { id: 'xl', name: 'XL', price: '$36.99', inStock: true },
          { id: 'xxl', name: 'XXL', price: '$38.99', inStock: false }
        ],
        specifications: [
          { label: 'Material', value: '50% Cotton, 50% Polyester' },
          { label: 'Weight', value: '8.0oz (227gsm)' },
          { label: 'Fit', value: 'Regular Fit' },
          { label: 'Neck', value: 'Ribbed Crew Neck' },
          { label: 'Care', value: 'Machine Wash Cold' }
        ],
        rating: 4.6,
        reviewCount: 134
      }
    ]
  },
  {
    id: 'print',
    name: 'Print',
    description: 'Paper and printed materials',
    icon: '🖨️',
    color: 'from-pink-500 to-red-600',
    path: '/products/print',
    subcategories: [
      {
        id: 'poster',
        name: 'Wall Poster',
        category: 'Print',
        categoryId: 'print',
        path: '/products/print/poster',
        mockupPath: '/mockup/print/poster',
        description: 'High-quality wall art prints on premium paper. Perfect for home decor, offices, or creative spaces.',
        price: '$19.99',
        salePrice: '$16.99',
        image: '🖼️',
        color: 'bg-yellow-500',
        tags: ['Poster', 'Wall Art', 'Print', 'Decor'],
        popular: true,
        icon: '🖼️',
        inStock: true,
        stockCount: 150,
        variants: [
          { id: 'a3', name: 'A3 (11.7" x 16.5")', price: '$19.99', inStock: true },
          { id: 'a2', name: 'A2 (16.5" x 23.4")', price: '$29.99', inStock: true },
          { id: 'a1', name: 'A1 (23.4" x 33.1")', price: '$39.99', inStock: true },
          { id: 'custom', name: 'Custom Size', price: '$24.99', inStock: false }
        ],
        specifications: [
          { label: 'Paper', value: '200gsm Glossy Art Paper' },
          { label: 'Print Method', value: 'Professional Inkjet Printing' },
          { label: 'Finish', value: 'Glossy Coating' },
          { label: 'Frame', value: 'Not Included' },
          { label: 'Shipping', value: 'Rolled in Protective Tube' }
        ],
        rating: 4.8,
        reviewCount: 189
      },
      {
        id: 'sticker',
        name: 'Vinyl Sticker',
        category: 'Print',
        categoryId: 'print',
        path: '/products/print/sticker',
        mockupPath: '/mockup/print/sticker',
        description: 'Durable vinyl stickers that stick to any smooth surface. Waterproof and weather-resistant.',
        price: '$5.99',
        image: '🏷️',
        color: 'bg-green-600',
        tags: ['Sticker', 'Vinyl', 'Durable', 'Waterproof'],
        popular: false,
        icon: '🏷️',
        inStock: true,
        stockCount: 400,
        variants: [
          { id: '3x3', name: '3" x 3"', price: '$3.99', inStock: true },
          { id: '4x4', name: '4" x 4"', price: '$5.99', inStock: true },
          { id: '5x7', name: '5" x 7"', price: '$8.99', inStock: true },
          { id: 'custom', name: 'Custom Size', price: '$6.99', inStock: true }
        ],
        specifications: [
          { label: 'Material', value: 'Removable Vinyl Sticker' },
          { label: 'Finish', value: 'Glossy with Clear Coating' },
          { label: 'Adhesive', value: 'Removable Adhesive' },
          { label: 'Durability', value: 'Waterproof, UV Resistant' },
          { label: 'Application', value: 'Smooth, Clean Surfaces' }
        ],
        rating: 4.5,
        reviewCount: 112
      },
      {
        id: 'business-card',
        name: 'Business Card',
        category: 'Print',
        categoryId: 'print',
        path: '/products/print/business-card',
        mockupPath: '/mockup/print/business-card',
        description: 'Professional business cards on premium cardstock. Perfect for networking and making a great first impression.',
        price: '$29.99',
        salePrice: '$24.99',
        image: '💼',
        color: 'bg-slate-600',
        tags: ['Business Card', 'Professional', 'Card Stock', 'Networking'],
        popular: false,
        icon: '💼',
        inStock: true,
        stockCount: 1000,
        variants: [
          { id: 'standard', name: 'Standard (3.5" x 2")', price: '$29.99', inStock: true },
          { id: 'square', name: 'Square (2.5" x 2.5")', price: '$32.99', inStock: true },
          { id: 'folded', name: 'Folded Card', price: '$39.99', inStock: false }
        ],
        specifications: [
          { label: 'Size', value: '3.5" x 2" (89mm x 51mm)' },
          { label: 'Paper', value: '350gsm Premium Cardstock' },
          { label: 'Finish', value: 'Matte Coating' },
          { label: 'Quantity', value: '250 Cards per Order' },
          { label: 'Corners', value: 'Rounded Corners' }
        ],
        rating: 4.7,
        reviewCount: 76
      }
    ]
  },
  {
    id: 'playmats',
    name: 'Playmats',
    description: 'Gaming and tabletop surfaces',
    icon: '🎮',
    color: 'from-green-500 to-blue-600',
    path: '/products/playmats',
    subcategories: [
      {
        id: 'gaming-playmat',
        name: 'Gaming Playmat',
        category: 'Playmats',
        categoryId: 'playmats',
        path: '/products/playmats/gaming',
        mockupPath: '/mockup/playmats/gaming',
        description: 'Custom gaming surface mats designed for optimal mouse tracking and gameplay. Perfect for esports and casual gaming.',
        price: '$44.99',
        salePrice: '$39.99',
        image: '🎮',
        color: 'bg-purple-600',
        tags: ['Gaming', 'Playmat', 'Surface', 'Mouse', 'Esports'],
        popular: true,
        icon: '🎮',
        inStock: true,
        stockCount: 30,
        variants: [
          { id: 'small', name: 'Small (12" x 10")', price: '$34.99', inStock: true },
          { id: 'medium', name: 'Medium (16" x 12")', price: '$39.99', inStock: true },
          { id: 'large', name: 'Large (24" x 12")', price: '$44.99', inStock: true },
          { id: 'xl', name: 'XL (36" x 16")', price: '$59.99', inStock: false }
        ],
        specifications: [
          { label: 'Material', value: 'Premium Fabric Surface' },
          { label: 'Size', value: '24" x 12" (61cm x 30.5cm)' },
          { label: 'Thickness', value: '3mm Anti-Slip Rubber Base' },
          { label: 'Tracking', value: 'Optimized for Gaming Mice' },
          { label: 'Edges', value: 'Stitched and Reinforced' }
        ],
        rating: 4.9,
        reviewCount: 145
      }
    ]
  }
];

// Helper functions to get products
export const getAllProducts = (): ProductConfig[] => {
  return productCategories.flatMap(category => category.subcategories);
};

export const getProductById = (id: string): ProductConfig | undefined => {
  return getAllProducts().find(product => product.id === id);
};

export const getProductByPath = (path: string): ProductConfig | undefined => {
  return getAllProducts().find(product => product.path === path);
};

export const getProductsByCategory = (categoryId: string): ProductConfig[] => {
  return getAllProducts().filter(product => product.categoryId === categoryId);
};

export const getPopularProducts = (): ProductConfig[] => {
  return getAllProducts().filter(product => product.popular);
};

export const getCategories = (): CategoryConfig[] => {
  return productCategories;
};

export const getCategoryById = (id: string): CategoryConfig | undefined => {
  return productCategories.find(category => category.id === id);
};

export const getInStockProducts = (): ProductConfig[] => {
  return getAllProducts().filter(product => product.inStock);
};

export const getSaleProducts = (): ProductConfig[] => {
  return getAllProducts().filter(product => product.salePrice);
};
