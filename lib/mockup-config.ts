export interface ProductConfig {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  path: string;
  description: string;
  price: string;
  image: string;
  color: string;
  tags: string[];
  popular: boolean;
  icon: string;
  component: string;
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

export const mockupCategories: CategoryConfig[] = [
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Personalized everyday items',
    icon: '🎨',
    color: 'from-blue-500 to-purple-600',
    path: '/mockup/accessories',
    subcategories: [
      {
        id: 'phone-case',
        name: 'Phone Case',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/mockup/accessories/phone-case',
        description: 'Custom phone cases for iPhone and Android',
        price: '$15.99',
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=48&h=48&fit=crop&auto=format',
        color: 'bg-blue-500',
        tags: ['Phone', 'Case', 'Protection'],
        popular: true,
        icon: '📱',
        component: 'PhoneCaseMockupGenerator'
      },
      {
        id: 'mug',
        name: 'Coffee Mug',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/mockup/accessories/mug',
        description: 'Ceramic mugs with your custom design',
        price: '$12.99',
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=48&h=48&fit=crop&auto=format',
        color: 'bg-orange-500',
        tags: ['Mug', 'Coffee', 'Ceramic'],
        popular: true,
        icon: '☕',
        component: 'MugMockupGenerator'
      },
      {
        id: 'magnet',
        name: 'Refrigerator Magnet',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/mockup/accessories/magnet',
        description: 'High-quality magnetic designs',
        price: '$4.99',
        image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=48&h=48&fit=crop&auto=format',
        color: 'bg-red-500',
        tags: ['Magnet', 'Fridge', 'Decal'],
        popular: false,
        icon: '🧲',
        component: 'MagnetMockupGenerator'
      },
      {
        id: 'coaster',
        name: 'Cork Coaster',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/mockup/accessories/coasters',
        description: 'Protect surfaces with style',
        price: '$8.99',
        image: 'https://images.unsplash.com/photo-1574085733277-851d9d856a5a?w=48&h=48&fit=crop&auto=format',
        color: 'bg-amber-500',
        tags: ['Coaster', 'Cork', 'Protection'],
        popular: false,
        icon: '🪵',
        component: 'CoasterMockupGenerator'
      },
      {
        id: 'tote-bag',
        name: 'Canvas Tote Bag',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/mockup/accessories/tote-bag',
        description: 'Eco-friendly shopping companion',
        price: '$18.99',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=48&h=48&fit=crop&auto=format',
        color: 'bg-green-500',
        tags: ['Tote', 'Canvas', 'Eco-friendly'],
        popular: false,
        icon: '👜',
        component: 'ToteBagMockupGenerator'
      },
      {
        id: 'notebook',
        name: 'Spiral Notebook',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/mockup/accessories/notebook',
        description: 'Personalized notebooks for creativity',
        price: '$9.99',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=48&h=48&fit=crop&auto=format',
        color: 'bg-purple-500',
        tags: ['Notebook', 'Spiral', 'Paper'],
        popular: false,
        icon: '📓',
        component: 'NotebookMockupGenerator'
      },
      {
        id: 'pinback-button',
        name: 'Pinback Button',
        category: 'Accessories',
        categoryId: 'accessories',
        path: '/mockup/accessories/pinback-button',
        description: 'Collectible pin designs',
        price: '$3.99',
        image: '🖇️',
        color: 'bg-pink-500',
        tags: ['Pin', 'Button', 'Collectible'],
        popular: false,
        icon: '🖇️',
        component: 'PinbackButtonMockupGenerator'
      }
    ]
  },
  {
    id: 'apparel',
    name: 'Apparel',
    description: 'Clothing and wearable items',
    icon: '👕',
    color: 'from-purple-500 to-pink-600',
    path: '/mockup/apparel',
    subcategories: [
      {
        id: 't-shirt',
        name: 'Classic T-Shirt',
        category: 'Apparel',
        categoryId: 'apparel',
        path: '/mockup/apparel/t-shirt',
        description: 'Premium cotton t-shirts',
        price: '$24.99',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=48&h=48&fit=crop&auto=format',
        color: 'bg-indigo-500',
        tags: ['T-Shirt', 'Cotton', 'Casual'],
        popular: true,
        icon: '👕',
        component: 'TShirtMockupGenerator'
      },
      {
        id: 'hoodie',
        name: 'Pullover Hoodie',
        category: 'Apparel',
        categoryId: 'apparel',
        path: '/mockup/apparel/hoodie',
        description: 'Comfortable fleece hoodies',
        price: '$39.99',
        image: '🧥',
        color: 'bg-gray-600',
        tags: ['Hoodie', 'Fleece', 'Warm'],
        popular: true,
        icon: '🧥',
        component: 'HoodieMockupGenerator'
      },
      {
        id: 'sweatshirt',
        name: 'Crewneck Sweatshirt',
        category: 'Apparel',
        categoryId: 'apparel',
        path: '/mockup/apparel/sweatshirt',
        description: 'Soft crewneck sweatshirts',
        price: '$34.99',
        image: '👔',
        color: 'bg-blue-600',
        tags: ['Sweatshirt', 'Crewneck', 'Comfortable'],
        popular: false,
        icon: '👔',
        component: 'SweatshirtMockupGenerator'
      }
    ]
  },
  {
    id: 'print',
    name: 'Print',
    description: 'Paper and printed materials',
    icon: '🖨️',
    color: 'from-pink-500 to-red-600',
    path: '/mockup/print',
    subcategories: [
      {
        id: 'poster',
        name: 'Wall Poster',
        category: 'Print',
        categoryId: 'print',
        path: '/mockup/print/poster',
        description: 'High-quality wall art prints',
        price: '$19.99',
        image: '🖼️',
        color: 'bg-yellow-500',
        tags: ['Poster', 'Wall Art', 'Print'],
        popular: true,
        icon: '🖼️',
        component: 'PosterMockupGenerator'
      },
      {
        id: 'sticker',
        name: 'Vinyl Sticker',
        category: 'Print',
        categoryId: 'print',
        path: '/mockup/print/sticker',
        description: 'Durable vinyl stickers',
        price: '$5.99',
        image: '🏷️',
        color: 'bg-green-600',
        tags: ['Sticker', 'Vinyl', 'Durable'],
        popular: false,
        icon: '🏷️',
        component: 'StickerMockupGenerator'
      },
      {
        id: 'business-card',
        name: 'Business Card',
        category: 'Print',
        categoryId: 'print',
        path: '/mockup/print/business-card',
        description: 'Professional business cards',
        price: '$29.99',
        image: '💼',
        color: 'bg-slate-600',
        tags: ['Business Card', 'Professional', 'Card Stock'],
        popular: false,
        icon: '💼',
        component: 'BusinessCardMockupGenerator'
      }
    ]
  },
  {
    id: 'playmats',
    name: 'Playmats',
    description: 'Gaming and tabletop surfaces',
    icon: '🎮',
    color: 'from-green-500 to-blue-600',
    path: '/mockup/playmats',
    subcategories: [
      {
        id: 'gaming-playmat',
        name: 'Gaming Playmat',
        category: 'Playmats',
        categoryId: 'playmats',
        path: '/mockup/playmats/gaming',
        description: 'Custom gaming surface mats',
        price: '$44.99',
        image: '🎮',
        color: 'bg-purple-600',
        tags: ['Gaming', 'Playmat', 'Surface'],
        popular: true,
        icon: '🎮',
        component: 'GamingPlaymatMockupGenerator'
      }
    ]
  }
];

// Helper functions to get products
export const getAllProducts = (): ProductConfig[] => {
  return mockupCategories.flatMap(category => category.subcategories);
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
  return mockupCategories;
};

export const getCategoryById = (id: string): CategoryConfig | undefined => {
  return mockupCategories.find(category => category.id === id);
};
