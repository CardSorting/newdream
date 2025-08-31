'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

const products = [
  // Accessories
  {
    id: 'phone-case',
    name: 'Phone Case',
    category: 'Accessories',
    path: '/products',
    description: 'Custom phone cases for iPhone and Android',
    price: '$15.99',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=48&h=48&fit=crop&auto=format',
    color: 'from-blue-500 to-blue-600',
    popular: true,
    icon: '📱'
  },
  {
    id: 'mug',
    name: 'Coffee Mug',
    category: 'Accessories',
    path: '/products',
    description: 'Ceramic mugs with your custom design',
    price: '$12.99',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=48&h=48&fit=crop&auto=format',
    color: 'from-orange-500 to-orange-600',
    popular: true,
    icon: '☕'
  },
  {
    id: 'magnet',
    name: 'Refrigerator Magnet',
    category: 'Accessories',
    path: '/products',
    description: 'High-quality magnetic designs',
    price: '$4.99',
    image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=48&h=48&fit=crop&auto=format',
    color: 'from-red-500 to-red-600',
    icon: '🧲'
  },
  {
    id: 'tote-bag',
    name: 'Canvas Tote Bag',
    category: 'Accessories',
    path: '/products',
    description: 'Eco-friendly shopping companion',
    price: '$18.99',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=48&h=48&fit=crop&auto=format',
    color: 'from-green-500 to-green-600',
    icon: '👜'
  },
  {
    id: 'notebook',
    name: 'Spiral Notebook',
    category: 'Accessories',
    path: '/products',
    description: 'Personalized notebooks for creativity',
    price: '$9.99',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=48&h=48&fit=crop&auto=format',
    color: 'from-purple-500 to-purple-600',
    icon: '📓'
  },
  
  // Apparel
  {
    id: 't-shirt',
    name: 'Classic T-Shirt',
    category: 'Apparel',
    path: '/products',
    description: 'Premium cotton t-shirts',
    price: '$24.99',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=48&h=48&fit=crop&auto=format',
    color: 'from-indigo-500 to-indigo-600',
    popular: true,
    icon: '👕'
  },
  {
    id: 'hoodie',
    name: 'Pullover Hoodie',
    category: 'Apparel',
    path: '/products',
    description: 'Comfortable fleece hoodies',
    price: '$39.99',
    image: '🧥',
    color: 'from-gray-600 to-gray-700',
    popular: true,
    icon: '🧥'
  },
  {
    id: 'sweatshirt',
    name: 'Crewneck Sweatshirt',
    category: 'Apparel',
    path: '/products',
    description: 'Soft crewneck sweatshirts',
    price: '$34.99',
    image: '👔',
    color: 'from-blue-600 to-blue-700',
    icon: '👔'
  },
  
  // Print
  {
    id: 'poster',
    name: 'Wall Poster',
    category: 'Print',
    path: '/products',
    description: 'High-quality wall art prints',
    price: '$19.99',
    image: '🖼️',
    color: 'from-yellow-500 to-yellow-600',
    popular: true,
    icon: '🖼️'
  },
  {
    id: 'sticker',
    name: 'Vinyl Sticker',
    category: 'Print',
    path: '/products',
    description: 'Durable vinyl stickers',
    price: '$5.99',
    image: '🏷️',
    color: 'from-green-600 to-green-700',
    icon: '🏷️'
  },
  {
    id: 'business-card',
    name: 'Business Card',
    category: 'Print',
    path: '/products',
    description: 'Professional business cards',
    price: '$29.99',
    image: '💼',
    color: 'from-slate-600 to-slate-700',
    icon: '💼'
  },
  
  // Playmats
  {
    id: 'gaming-playmat',
    name: 'Gaming Playmat',
    category: 'Playmats',
    path: '/products',
    description: 'Custom gaming surface mats',
    price: '$44.99',
    image: '🎮',
    color: 'from-purple-600 to-purple-700',
    popular: true,
    icon: '🎮'
  }
];

const categories = [
  { 
    name: 'Accessories', 
    products: products.filter(p => p.category === 'Accessories'),
    icon: '🎨',
  },
  { 
    name: 'Apparel', 
    products: products.filter(p => p.category === 'Apparel'),
    icon: '👕',
  },
  { 
    name: 'Print', 
    products: products.filter(p => p.category === 'Print'),
    icon: '🖨️',
  },
  { 
    name: 'Playmats', 
    products: products.filter(p => p.category === 'Playmats'),
    icon: '🎮',
  }
];

const featuredProducts = products.filter(p => p.popular);

export default function ProductsMegaMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const categoryTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
      setHoveredCategory(null);
    }, 150);
  };

  const handleCategoryMouseEnter = (categoryName: string) => {
    if (categoryTimeoutRef.current) {
      clearTimeout(categoryTimeoutRef.current);
      categoryTimeoutRef.current = null;
    }
    setHoveredCategory(categoryName);
  };

  const handleCategoryMouseLeave = () => {
    categoryTimeoutRef.current = setTimeout(() => {
      setHoveredCategory(null);
    }, 200);
  };

  const handleRightPanelMouseEnter = () => {
    if (categoryTimeoutRef.current) {
      clearTimeout(categoryTimeoutRef.current);
      categoryTimeoutRef.current = null;
    }
  };

  const handleRightPanelMouseLeave = () => {
    categoryTimeoutRef.current = setTimeout(() => {
      setHoveredCategory(null);
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (categoryTimeoutRef.current) {
        clearTimeout(categoryTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div 
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      ref={menuRef}
    >
      {/* Trigger */}
      <button 
        className="flex items-center space-x-1 text-gray-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-white/10"
      >
        <span>Browse Products</span>
        <svg 
          className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Slim Vertical Mega Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white/96 backdrop-blur-xl rounded-xl shadow-2xl border border-white/30 overflow-hidden z-50">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Browse Products
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">14+ product types available</p>
          </div>

          <div className="flex">
            {/* Left Side - Categories List */}
            <div className="w-40 border-r border-gray-100">
              {/* Popular Section */}
              <div 
                className="px-3 py-2 hover:bg-purple-50 cursor-pointer transition-colors border-b border-gray-50"
                onMouseEnter={() => handleCategoryMouseEnter('popular')}
              >
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 bg-gradient-to-br from-yellow-400 to-orange-500 rounded flex items-center justify-center">
                    <span className="text-white text-xs">⭐</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-semibold text-gray-800">Popular</div>
                    <div className="text-xs text-gray-500">{featuredProducts.length} items</div>
                  </div>
                  <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Category List */}
              {categories.map((category, index) => (
                <div 
                  key={category.name}
                  className="px-3 py-2 hover:bg-purple-50 cursor-pointer transition-colors border-b border-gray-50"
                  onMouseEnter={() => handleCategoryMouseEnter(category.name)}
                >
                  <div className="flex items-center space-x-2">
                    <div className={`w-5 h-5 bg-gradient-to-br ${
                      index === 0 ? 'from-blue-500 to-purple-600' :
                      index === 1 ? 'from-purple-500 to-pink-600' :
                      index === 2 ? 'from-pink-500 to-red-600' :
                      'from-green-500 to-blue-600'
                    } rounded flex items-center justify-center`}>
                      <span className="text-white text-xs">{category.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-semibold text-gray-800">{category.name}</div>
                      <div className="text-xs text-gray-500">{category.products.length} items</div>
                    </div>
                    <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}

              {/* View All */}
              <Link 
                href="/products"
                className="px-3 py-2 hover:bg-purple-50 cursor-pointer transition-colors flex items-center space-x-2"
              >
                <div className="w-5 h-5 bg-gradient-to-br from-gray-400 to-gray-600 rounded flex items-center justify-center">
                  <span className="text-white text-xs">📋</span>
                </div>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-gray-800">View All</div>
                  <div className="text-xs text-gray-500">Complete catalog</div>
                </div>
                <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </Link>
            </div>

            {/* Right Side - Product Details */}
            <div 
              className="w-40 bg-gray-50/50 min-h-[300px] relative"
              onMouseEnter={handleRightPanelMouseEnter}
              onMouseLeave={handleRightPanelMouseLeave}
            >
              <div className="absolute inset-0 p-3 overflow-y-auto">
                {hoveredCategory === 'popular' && (
                  <div className="h-full">
                    <div className="text-xs font-semibold text-gray-700 mb-2 pb-1 border-b border-gray-200">
                      Most Popular
                    </div>
                    <div className="space-y-1">
                      {featuredProducts.slice(0, 6).map((product) => (
                        <Link
                          key={product.id}
                          href={product.path}
                          className="group flex items-center space-x-2 p-1.5 rounded hover:bg-white hover:shadow-sm transition-all duration-200 cursor-pointer"
                        >
                          <div className={`w-4 h-4 bg-gradient-to-br ${product.color} rounded flex items-center justify-center flex-shrink-0`}>
                            <span className="text-white text-xs">{product.icon}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-medium text-gray-800 group-hover:text-purple-700 transition-colors text-xs truncate">
                              {product.name}
                            </h5>
                            <p className="text-xs text-gray-500">{product.price}</p>
                          </div>
                          <div className="text-xs text-orange-500 font-bold">🔥</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {categories.map((category) => (
                  hoveredCategory === category.name && (
                    <div key={category.name} className="h-full">
                      <div className="text-xs font-semibold text-gray-700 mb-2 pb-1 border-b border-gray-200">
                        {category.name}
                      </div>
                      <div className="text-xs text-gray-500 mb-2"></div>
                      <div className="space-y-1">
                        {category.products.map((product) => (
                          <Link
                            key={product.id}
                            href={product.path}
                            className="group flex items-center space-x-2 p-1.5 rounded hover:bg-white hover:shadow-sm transition-all duration-200 cursor-pointer"
                          >
                            <div className={`w-4 h-4 bg-gradient-to-br ${product.color} rounded flex items-center justify-center flex-shrink-0`}>
                              <span className="text-white text-xs">{product.icon}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <h5 className="font-medium text-gray-800 group-hover:text-purple-700 transition-colors text-xs truncate">
                                  {product.name}
                                </h5>
                                {product.popular && (
                                  <span className="text-xs text-orange-500 font-bold ml-1">🔥</span>
                                )}
                              </div>
                              <p className="text-xs text-gray-500">{product.price}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )
                ))}

                {!hoveredCategory && (
                  <div className="h-full flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <div className="text-2xl mb-1">👈</div>
                      <div className="text-xs">Hover categories to explore</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm">🚀</span>
                <span className="text-xs font-medium">Ready to start?</span>
              </div>
              <Link
                href="/auth/signin"
                className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded text-xs font-semibold transition-colors"
              >
                Sign Up Free
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}