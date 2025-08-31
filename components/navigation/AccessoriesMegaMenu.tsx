'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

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

  // Static accessories data for navigation
  const accessories = [
    { id: '1', name: 'Phone Case', path: '/products/accessories/phone-case', popular: true, icon: '📱', color: 'bg-blue-500' },
    { id: '2', name: 'Coffee Mug', path: '/products/accessories/mug', popular: true, icon: '☕', color: 'bg-orange-500' },
    { id: '3', name: 'Refrigerator Magnet', path: '/products/accessories/magnet', popular: false, icon: '🧲', color: 'bg-red-500' },
    { id: '4', name: 'Cork Coaster', path: '/products/accessories/coasters', popular: false, icon: '🪵', color: 'bg-amber-500' },
    { id: '5', name: 'Canvas Tote Bag', path: '/products/accessories/tote-bag', popular: false, icon: '👜', color: 'bg-green-500' },
    { id: '6', name: 'Spiral Notebook', path: '/products/accessories/notebook', popular: false, icon: '📓', color: 'bg-purple-500' },
    { id: '7', name: 'Pinback Button', path: '/products/accessories/pinback-button', popular: false, icon: '📌', color: 'bg-pink-500' }
  ];
  const featuredAccessories = accessories.filter(item => item.popular);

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
                        {item.icon}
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
                        {item.icon}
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
                href="/products/accessories"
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
