'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

const mockupCategories = [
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
        path: '/mockup/accessories/phone-case',
        icon: '📱',
        popular: true
      },
      {
        id: 'mug',
        name: 'Coffee Mug',
        path: '/mockup/accessories/mug',
        icon: '☕',
        popular: true
      },
      {
        id: 'magnet',
        name: 'Fridge Magnet',
        path: '/mockup/accessories/magnet',
        icon: '🧲'
      },
      {
        id: 'coaster',
        name: 'Cork Coaster',
        path: '/mockup/accessories/coasters',
        icon: '🪵'
      },
      {
        id: 'tote-bag',
        name: 'Tote Bag',
        path: '/mockup/accessories/tote-bag',
        icon: '👜'
      },
      {
        id: 'notebook',
        name: 'Spiral Notebook',
        path: '/mockup/accessories/notebook',
        icon: '📓'
      },
      {
        id: 'pinback-button',
        name: 'Pinback Button',
        path: '/mockup/accessories/pinback-button',
        icon: '🖇️'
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
        path: '/mockup/apparel/t-shirt',
        icon: '👕',
        popular: true
      },
      {
        id: 'hoodie',
        name: 'Pullover Hoodie',
        path: '/mockup/apparel/hoodie',
        icon: '🧥',
        popular: true
      },
      {
        id: 'sweatshirt',
        name: 'Crewneck Sweatshirt',
        path: '/mockup/apparel/sweatshirt',
        icon: '👔'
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
        path: '/mockup/print/poster',
        icon: '🖼️',
        popular: true
      },
      {
        id: 'sticker',
        name: 'Vinyl Sticker',
        path: '/mockup/print/sticker',
        icon: '🏷️'
      },
      {
        id: 'business-card',
        name: 'Business Card',
        path: '/mockup/print/business-card',
        icon: '💼'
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
        path: '/mockup/playmats/gaming',
        icon: '🎮',
        popular: true
      }
    ]
  }
];

export default function MockupsMegaMenu() {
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

  const handleCategoryMouseEnter = (categoryId: string) => {
    if (categoryTimeoutRef.current) {
      clearTimeout(categoryTimeoutRef.current);
      categoryTimeoutRef.current = null;
    }
    setHoveredCategory(categoryId);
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

  const popularItems = mockupCategories.flatMap(cat =>
    cat.subcategories.filter(sub => sub.popular)
  );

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
        <span>Mockups</span>
        <svg
          className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Mega Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-96 bg-white/96 backdrop-blur-xl rounded-xl shadow-2xl border border-white/30 overflow-hidden z-50">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Mockup Categories
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">Choose your product type</p>
          </div>

          <div className="flex">
            {/* Left Side - Categories List */}
            <div className="w-48 border-r border-gray-100">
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
                    <div className="text-xs text-gray-500">{popularItems.length} items</div>
                  </div>
                  <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Category List */}
              {mockupCategories.map((category, index) => (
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
                      <div className="text-xs text-gray-500">{category.subcategories.length} types</div>
                    </div>
                    <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}

              {/* View All */}
              <Link
                href="/mockup"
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

            {/* Right Side - Subcategories */}
            <div
              className="w-48 bg-gray-50/50 min-h-[300px] relative"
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
                      {popularItems.slice(0, 8).map((item) => (
                        <Link
                          key={`${item.id}-popular`}
                          href={item.path}
                          className="group flex items-center space-x-2 p-1.5 rounded hover:bg-white hover:shadow-sm transition-all duration-200 cursor-pointer"
                        >
                          <div className="w-4 h-4 bg-gradient-to-br from-orange-400 to-red-500 rounded flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xs">{item.icon}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-medium text-gray-800 group-hover:text-purple-700 transition-colors text-xs truncate">
                              {item.name}
                            </h5>
                          </div>
                          <div className="text-xs text-orange-500 font-bold">🔥</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {mockupCategories.map((category) => (
                  hoveredCategory === category.id && (
                    <div key={category.id} className="h-full">
                      <div className="text-xs font-semibold text-gray-700 mb-2 pb-1 border-b border-gray-200">
                        {category.name}
                      </div>
                      <div className="text-xs text-gray-500 mb-2">{category.description}</div>
                      <div className="space-y-1">
                        {category.subcategories.map((subcategory) => (
                          <Link
                            key={subcategory.id}
                            href={subcategory.path}
                            className="group flex items-center space-x-2 p-1.5 rounded hover:bg-white hover:shadow-sm transition-all duration-200 cursor-pointer"
                          >
                            <div className="w-4 h-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded flex items-center justify-center flex-shrink-0">
                              <span className="text-white text-xs">{subcategory.icon}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <h5 className="font-medium text-gray-800 group-hover:text-purple-700 transition-colors text-xs truncate">
                                  {subcategory.name}
                                </h5>
                                {subcategory.popular && (
                                  <span className="text-xs text-orange-500 font-bold ml-1">🔥</span>
                                )}
                              </div>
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
                <span className="text-xs font-medium">Ready to create?</span>
              </div>
              <Link
                href="/generate"
                className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded text-xs font-semibold transition-colors"
              >
                Start Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
