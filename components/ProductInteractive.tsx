'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Decimal } from '@prisma/client/runtime/library';

interface ProductVariant {
  id: string;
  name: string;
  price: Decimal;
  inStock: boolean;
  image?: string | null;
}

interface ProductInteractiveProps {
  variants?: ProductVariant[];
  inStock: boolean;
  mockupPath: string;
  description: string;
  specifications?: { label: string; value: string }[];
  reviewCount: number;
  productColor: string;
  productIcon: string;
}

export default function ProductInteractive({
  variants = [],
  inStock,
  mockupPath,
  description,
  specifications = [],
  reviewCount,
  productColor,
  productIcon,
}: ProductInteractiveProps) {
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'description' | 'specifications' | 'reviews'>('description');

  const selectedVariantData = variants.find(v => v.id === selectedVariant);

  return (
    <div>
      {/* Variants */}
      {variants.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Options</h3>
          <div className="grid grid-cols-2 gap-2">
            {variants.map((variant) => (
              <button
                key={variant.id}
                onClick={() => setSelectedVariant(variant.id === selectedVariant ? null : variant.id)}
                className={`p-3 border rounded-lg text-sm font-medium transition-colors ${
                  variant.id === selectedVariant
                    ? 'border-purple-300 bg-purple-50 text-purple-700'
                    : variant.inStock
                    ? 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                    : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
                disabled={!variant.inStock}
              >
                {variant.name}
                <span className="block text-xs text-gray-500 mt-1">${variant.price.toNumber().toFixed(2)}</span>
              </button>
            ))}
          </div>
          {selectedVariantData && (
            <div className="mt-3 p-3 bg-purple-50 rounded-lg">
              <p className="text-sm text-purple-700">
                Selected: {selectedVariantData.name} - ${selectedVariantData.price.toNumber().toFixed(2)}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Add to Cart / Create Mockup */}
      <div className="space-y-3 mb-6">
        <Link
          href={mockupPath}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 text-center block"
        >
          Create Custom Design Here
        </Link>
        <button
          className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-300 ${
            inStock
              ? 'bg-gray-100 text-gray-900 hover:bg-gray-200'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
          disabled={!inStock}
          onClick={() => {
            // Add cart functionality here
            const item = selectedVariantData || { name: 'Base Product', price: 0 };
            console.log('Adding to cart:', item);
            // You can implement cart state management here
          }}
        >
          Add to Cart
        </button>
      </div>

      {/* Product Details Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-16">
        <div className="border-b border-gray-200">
          <nav className="flex">
            <button 
              onClick={() => setActiveTab('description')}
              className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'description'
                  ? 'text-purple-600 border-purple-600 bg-purple-50'
                  : 'text-gray-500 hover:text-gray-700 hover:border-gray-300 border-transparent'
              }`}
            >
              Description
            </button>
            <button 
              onClick={() => setActiveTab('specifications')}
              className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'specifications'
                  ? 'text-purple-600 border-purple-600 bg-purple-50'
                  : 'text-gray-500 hover:text-gray-700 hover:border-gray-300 border-transparent'
              }`}
            >
              Specifications
            </button>
            <button 
              onClick={() => setActiveTab('reviews')}
              className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'reviews'
                  ? 'text-purple-600 border-purple-600 bg-purple-50'
                  : 'text-gray-500 hover:text-gray-700 hover:border-gray-300 border-transparent'
              }`}
            >
              Reviews ({reviewCount})
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'description' && (
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed">{description}</p>
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="prose max-w-none">
              {specifications.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {specifications.map((spec, index) => (
                    <div key={index} className="flex justify-between py-2 border-b border-gray-100">
                      <span className="font-medium text-gray-900">{spec.label}:</span>
                      <span className="text-gray-600">{spec.value}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">No specifications available.</p>
              )}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="prose max-w-none">
              <p className="text-gray-600">Reviews functionality coming soon...</p>
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  We're working on a comprehensive review system. Check back soon!
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}