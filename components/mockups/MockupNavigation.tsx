'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const mockupCategories = [
  {
    name: 'Accessories',
    path: '/mockup/accessories',
    description: 'Phone cases, mugs, magnets, and more',
    icon: '📱'
  },
  {
    name: 'Apparel',
    path: '/mockup/apparel',
    description: 'T-shirts, hoodies, and clothing',
    icon: '👕'
  },
  {
    name: 'Print',
    path: '/mockup/print',
    description: 'Posters, stickers, and prints',
    icon: '🖼️'
  },
  {
    name: 'Playmats',
    path: '/mockup/playmats',
    description: 'Gaming playmats and tabletop accessories',
    icon: '🎲'
  }
];

export default function MockupNavigation() {
  const pathname = usePathname();

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center space-x-1 sm:space-x-4 py-4">
          {mockupCategories.map((category) => {
            const isActive = pathname === category.path;
            return (
              <Link
                key={category.path}
                href={category.path}
                className={`
                  flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors
                  ${isActive 
                    ? 'bg-blue-100 text-blue-700 border border-blue-200' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }
                `}
              >
                <span className="mr-2 text-lg">{category.icon}</span>
                <div className="hidden sm:block">
                  <div className="font-medium">{category.name}</div>
                  <div className="text-xs text-gray-500">{category.description}</div>
                </div>
                <div className="sm:hidden font-medium">{category.name}</div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
