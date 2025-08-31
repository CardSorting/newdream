'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

const accessories = [
  {
    id: 'phone-case',
    name: 'Phone Case',
    path: '/mockup/accessories/phone-case',
    description: 'Custom phone cases for iPhone and Android',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=48&h=48&fit=crop&auto=format',
    color: 'bg-blue-500',
    popular: true
  },
  {
    id: 'mug',
    name: 'Coffee Mug',
    path: '/mockup/accessories/mug',
    description: 'Ceramic mugs with your custom design',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=48&h=48&fit=crop&auto=format',
    color: 'bg-orange-500',
    popular: true
  },
  {
    id: 'magnet',
    name: 'Fridge Magnet',
    path: '/mockup/accessories/magnet',
    description: 'High-quality magnetic designs',
    image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=48&h=48&fit=crop&auto=format',
    color: 'bg-red-500'
  },
  {
    id: 'coaster',
    name: 'Cork Coaster',
    path: '/mockup/accessories/coasters',
    description: 'Protect surfaces with style',
    image: 'https://images.unsplash.com/photo-1574085733277-851d9d856a5a?w=48&h=48&fit=crop&auto=format',
    color: 'bg-amber-500'
  },
  {
    id: 'tote-bag',
    name: 'Tote Bag',
    path: '/mockup/accessories/tote-bag',
    description: 'Eco-friendly shopping companion',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=48&h=48&fit=crop&auto=format',
    color: 'bg-green-500'
  },
  {
    id: 'notebook',
    name: 'Spiral Notebook',
    path: '/mockup/accessories/notebook',
    description: 'Personalized notebooks for creativity',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=48&h=48&fit=crop&auto=format',
    color: 'bg-purple-500'
  },
  {
    id: 'pinback-button',
    name: 'Pinback Button',
    path: '/mockup/accessories/pinback-button',
    description: 'Collectible pin designs',
    image: '🖇️',
    color: 'bg-pink-500'
  }
];

const featuredAccessories = accessories.filter(item => item.popular);

export default function AccessoriesMegaMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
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
    }, 75);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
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
        <span>Accessories</span>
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
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              🎨 Accessories
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">Personalized everyday items</p>
          </div>

          <div className="p-4">
            {/* Popular Section */}
            <div className="mb-4">
              <h4 className="text-xs font-semibold text-gray-700 mb-2 flex items-center">
                <span className="text-yellow-500 mr-1">⭐</span>
                Popular Accessories
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {featuredAccessories.map((item) => (
                  <Link
                    key={item.id}
                    href={item.path}
                    className="group flex items-center space-x-2 p-2 rounded-lg hover:bg-blue-50 hover:shadow-sm transition-all duration-200 cursor-pointer"
                  >
                    <div className={`w-8 h-8 ${item.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-sm">
                        {item.image.startsWith('http') ? '📱' : item.image}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="font-medium text-gray-800 group-hover:text-blue-700 transition-colors text-xs truncate">
                        {item.name}
                      </h5>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* All Accessories Grid */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 mb-2">All Accessories</h4>
              <div className="grid grid-cols-2 gap-2">
                {accessories.map((item) => (
                  <Link
                    key={item.id}
                    href={item.path}
                    className="group flex items-center space-x-2 p-2 rounded-lg hover:bg-blue-50 hover:shadow-sm transition-all duration-200 cursor-pointer"
                  >
                    <div className={`w-8 h-8 ${item.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-sm">
                        {item.image.startsWith('http') ? '📱' : item.image}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="font-medium text-gray-800 group-hover:text-blue-700 transition-colors text-xs truncate">
                        {item.name}
                      </h5>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm">🚀</span>
                <span className="text-xs font-medium">Create custom accessories</span>
              </div>
              <Link
                href="/mockup/accessories"
                className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded text-xs font-semibold transition-colors"
              >
                View All
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
