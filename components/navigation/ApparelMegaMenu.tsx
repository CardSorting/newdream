'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

const apparel = [
  {
    id: 't-shirt',
    name: 'Classic T-Shirt',
    path: '/mockup/apparel/t-shirt',
    description: 'Premium cotton t-shirts',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=48&h=48&fit=crop&auto=format',
    color: 'bg-indigo-500',
    popular: true
  },
  {
    id: 'hoodie',
    name: 'Pullover Hoodie',
    path: '/mockup/apparel/hoodie',
    description: 'Comfortable fleece hoodies',
    image: '🧥',
    color: 'bg-gray-600',
    popular: true
  },
  {
    id: 'sweatshirt',
    name: 'Crewneck Sweatshirt',
    path: '/mockup/apparel/sweatshirt',
    description: 'Soft crewneck sweatshirts',
    image: '👔',
    color: 'bg-blue-600'
  }
];

const featuredApparel = apparel.filter(item => item.popular);

export default function ApparelMegaMenu() {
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
        <span>Apparel</span>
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
              👕 Apparel
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">Clothing and wearable items</p>
          </div>

          <div className="p-4">
            {/* Popular Section */}
            <div className="mb-4">
              <h4 className="text-xs font-semibold text-gray-700 mb-2 flex items-center">
                <span className="text-yellow-500 mr-1">⭐</span>
                Popular Apparel
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {featuredApparel.map((item) => (
                  <Link
                    key={item.id}
                    href={item.path}
                    className="group flex items-center space-x-3 p-3 rounded-lg hover:bg-purple-50 hover:shadow-sm transition-all duration-200 cursor-pointer"
                  >
                    <div className={`w-10 h-10 ${item.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-lg">
                        {item.image.startsWith('http') ? '👕' : item.image}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="font-medium text-gray-800 group-hover:text-purple-700 transition-colors text-sm">
                        {item.name}
                      </h5>
                      <p className="text-xs text-gray-600 mb-1">{item.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* All Apparel Grid */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 mb-2">All Apparel</h4>
              <div className="grid grid-cols-1 gap-2">
                {apparel.map((item) => (
                  <Link
                    key={item.id}
                    href={item.path}
                    className="group flex items-center space-x-3 p-3 rounded-lg hover:bg-purple-50 hover:shadow-sm transition-all duration-200 cursor-pointer"
                  >
                    <div className={`w-10 h-10 ${item.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-lg">
                        {item.image.startsWith('http') ? '👕' : item.image}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="font-medium text-gray-800 group-hover:text-purple-700 transition-colors text-sm">
                        {item.name}
                      </h5>
                      <p className="text-xs text-gray-600 mb-1">{item.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm">🚀</span>
                <span className="text-xs font-medium">Create custom apparel</span>
              </div>
              <Link
                href="/mockup/apparel"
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
