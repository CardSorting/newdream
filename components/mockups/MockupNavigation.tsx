'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const mockupCategories = [
  {
    name: 'Accessories',
    path: '/mockup/accessories',
    description: 'Phone cases, mugs, magnets, and more',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=40&h=40&fit=crop&auto=format'
  },
  {
    name: 'Apparel',
    path: '/mockup/apparel',
    description: 'T-shirts, hoodies, and clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=40&h=40&fit=crop&auto=format'
  },
  {
    name: 'Print',
    path: '/mockup/print',
    description: 'Posters, stickers, and prints',
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=40&h=40&fit=crop&auto=format'
  },
  {
    name: 'Playmats',
    path: '/mockup/playmats',
    description: 'Gaming playmats and tabletop accessories',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=40&h=40&fit=crop&auto=format'
  }
];

export default function MockupNavigation() {
  const pathname = usePathname();

  return (
    <div className="bg-white/70 backdrop-blur-md border-b border-purple-100/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 py-6">
          {mockupCategories.map((category) => {
            const isActive = pathname === category.path;
            return (
              <Link
                key={category.path}
                href={category.path}
                className={`group relative overflow-hidden flex items-center px-6 py-4 rounded-2xl text-sm font-medium transition-all duration-300 hover:scale-105 hover:-translate-y-1 ${
                  isActive 
                    ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10 text-purple-700 border-2 border-purple-200/50 shadow-lg' 
                    : 'bg-white/50 text-slate-600 hover:text-slate-800 hover:bg-white/80 border-2 border-transparent hover:border-purple-100/50 hover:shadow-md'
                }`}
              >
                {/* Background decoration */}
                <div className={`absolute inset-0 bg-gradient-to-br ${isActive ? 'from-purple-50/50 to-pink-50/50' : 'from-slate-50/50 to-white/50'} transition-opacity duration-300`}></div>
                
                {/* Icon */}
                <div className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center mr-3 transition-all duration-300 overflow-hidden ${
                  isActive 
                    ? 'bg-gradient-to-r from-purple-400 to-pink-400 shadow-lg' 
                    : 'bg-slate-100 group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400'
                }`}>
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-8 h-8 object-cover rounded-lg"
                  />
                </div>
                
                <div className="relative z-10 hidden sm:block">
                  <div className="font-bold text-base">{category.name}</div>
                  <div className={`text-xs mt-0.5 ${isActive ? 'text-purple-500' : 'text-slate-500 group-hover:text-slate-600'}`}>
                    {category.description}
                  </div>
                </div>
                
                <div className="relative z-10 sm:hidden font-bold">{category.name}</div>
                
                {/* Active indicator */}
                {isActive && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                )}
                
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-pink-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
