'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

// Static categories data for client-side navigation
const productCategories = [
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Personalized everyday items',
    icon: '🎨',
    color: 'from-blue-500 to-purple-600',
    path: '/products/accessories',
    popular: true,
    subcategories: [
      { name: 'Phone Case', path: '/products/accessories/phone-case' },
      { name: 'Coffee Mug', path: '/products/accessories/mug' },
      { name: 'Refrigerator Magnet', path: '/products/accessories/magnet' },
      { name: 'Cork Coaster', path: '/products/accessories/coasters' },
      { name: 'Canvas Tote Bag', path: '/products/accessories/tote-bag' },
      { name: 'Spiral Notebook', path: '/products/accessories/notebook' },
      { name: 'Pinback Button', path: '/products/accessories/pinback-button' }
    ]
  },
  {
    id: 'apparel',
    name: 'Apparel',
    description: 'Clothing and wearable items',
    icon: '👕',
    color: 'from-purple-500 to-pink-600',
    path: '/products/apparel',
    popular: true,
    subcategories: [
      { name: 'Classic T-Shirt', path: '/products/apparel/t-shirt' },
      { name: 'Pullover Hoodie', path: '/products/apparel/hoodie' },
      { name: 'Crewneck Sweatshirt', path: '/products/apparel/sweatshirt' }
    ]
  },
  {
    id: 'print',
    name: 'Print',
    description: 'Paper and printed materials',
    icon: '🖨️',
    color: 'from-pink-500 to-red-600',
    path: '/products/print',
    popular: true,
    subcategories: [
      { name: 'Wall Poster', path: '/products/print/poster' },
      { name: 'Vinyl Sticker', path: '/products/print/sticker' },
      { name: 'Business Card', path: '/products/print/business-card' }
    ]
  },
  {
    id: 'playmats',
    name: 'Playmats',
    description: 'Gaming and tabletop surfaces',
    icon: '🎮',
    color: 'from-green-500 to-blue-600',
    path: '/products/playmats',
    popular: false,
    subcategories: [
      { name: 'Gaming Playmat', path: '/products/playmats/gaming' }
    ]
  }
];

const featuredCategories = productCategories.filter(cat => cat.popular);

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
    }, 75);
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
            <p className="text-xs text-gray-500 mt-0.5">{productCategories.reduce((total, cat) => total + cat.subcategories.length, 0)}+ product types available</p>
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
                    <div className="text-xs text-gray-500">{featuredCategories.length} categories</div>
                  </div>
                  <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Category List */}
              {productCategories.map((category, index) => (
                <div
                  key={category.id}
                  className="px-3 py-2 hover:bg-purple-50 cursor-pointer transition-colors border-b border-gray-50"
                  onMouseEnter={() => handleCategoryMouseEnter(category.id)}
                >
                  <div className="flex items-center space-x-2">
                    <div className={`w-5 h-5 bg-gradient-to-br ${category.color} rounded flex items-center justify-center`}>
                      <span className="text-white text-xs">{category.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-semibold text-gray-800">{category.name}</div>
                      <div className="text-xs text-gray-500">{category.subcategories.length} products</div>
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

            {/* Right Side - Category Details */}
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
                      {featuredCategories.slice(0, 6).map((category) => (
                        <Link
                          key={category.id}
                          href={category.path}
                          className="group flex items-center space-x-2 p-1.5 rounded hover:bg-white hover:shadow-sm transition-all duration-200 cursor-pointer"
                        >
                          <div className={`w-4 h-4 bg-gradient-to-br ${category.color} rounded flex items-center justify-center flex-shrink-0`}>
                            <span className="text-white text-xs">{category.icon}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-medium text-gray-800 group-hover:text-purple-700 transition-colors text-xs truncate">
                              {category.name}
                            </h5>
                            <p className="text-xs text-gray-500 truncate">{category.description}</p>
                          </div>
                          <div className="text-xs text-orange-500 font-bold">🔥</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {productCategories.map((category) => (
                  hoveredCategory === category.id && (
                    <div key={category.id} className="h-full">
                      <div className="text-xs font-semibold text-gray-700 mb-2 pb-1 border-b border-gray-200">
                        {category.name}
                      </div>
                      <div className="text-xs text-gray-500 mb-2">{category.description}</div>
                      <div className="space-y-1">
                        {category.subcategories.map((subcategory, index) => (
                          <Link
                            key={`${category.id}-${index}`}
                            href={subcategory.path}
                            className="group flex items-center space-x-2 p-1.5 rounded hover:bg-white hover:shadow-sm transition-all duration-200 cursor-pointer"
                          >
                            <div className={`w-4 h-4 bg-gradient-to-br ${category.color} rounded flex items-center justify-center flex-shrink-0`}>
                              <span className="text-white text-xs">{category.icon}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <h5 className="font-medium text-gray-800 group-hover:text-purple-700 transition-colors text-xs truncate">
                                {subcategory.name}
                              </h5>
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
