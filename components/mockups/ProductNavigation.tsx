'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const productCategories = [
  {
    name: 'Accessories',
    path: '/mockup/accessories',
    icon: '📱',
    products: [
      { name: 'Phone Case', path: '/mockup/accessories/phone-case' },
      { name: 'Coffee Mug', path: '/mockup/accessories/mug' },
      { name: 'Refrigerator Magnet', path: '/mockup/accessories/magnet' },
      { name: 'Cork Coaster', path: '/mockup/accessories/coasters' },
      { name: 'Canvas Tote Bag', path: '/mockup/accessories/tote-bag' },
      { name: 'Spiral Notebook', path: '/mockup/accessories/notebook' },
      { name: 'Pinback Button', path: '/mockup/accessories/pinback-button' }
    ]
  },
  {
    name: 'Apparel',
    path: '/mockup/apparel',
    icon: '👕',
    products: [
      { name: 'Classic T-Shirt', path: '/mockup/apparel/t-shirt' },
      { name: 'Pullover Hoodie', path: '/mockup/apparel/hoodie' },
      { name: 'Crewneck Sweatshirt', path: '/mockup/apparel/sweatshirt' }
    ]
  },
  {
    name: 'Print',
    path: '/mockup/print',
    icon: '🖼️',
    products: [
      { name: 'Wall Poster', path: '/mockup/print/poster' },
      { name: 'Vinyl Sticker', path: '/mockup/print/sticker' },
      { name: 'Business Card', path: '/mockup/print/business-card' }
    ]
  },
  {
    name: 'Playmats',
    path: '/mockup/playmats',
    icon: '🎲',
    products: [
      { name: 'Gaming Playmat', path: '/mockup/playmats/gaming' }
    ]
  }
];

export default function ProductNavigation() {
  const pathname = usePathname();

  // Find the current category and product
  const currentCategory = productCategories.find(category => 
    pathname.startsWith(category.path)
  );

  const currentProduct = currentCategory?.products.find(product => 
    pathname === product.path
  );

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Category Navigation */}
        <div className="flex flex-wrap justify-center space-x-1 sm:space-x-4 py-4 border-b border-gray-100">
          {productCategories.map((category) => {
            const isActive = pathname.startsWith(category.path);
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
                </div>
                <div className="sm:hidden font-medium">{category.name}</div>
              </Link>
            );
          })}
        </div>

        {/* Product Navigation (only show if we're in a category) */}
        {currentCategory && (
          <div className="py-3">
            <div className="flex flex-wrap justify-center space-x-1 sm:space-x-2">
              {currentCategory.products.map((product) => {
                const isActive = pathname === product.path;
                return (
                  <Link
                    key={product.path}
                    href={product.path}
                    className={`
                      px-3 py-1 rounded-md text-xs sm:text-sm font-medium transition-colors
                      ${isActive 
                        ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                      }
                    `}
                  >
                    {product.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
