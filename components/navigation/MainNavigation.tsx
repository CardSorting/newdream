'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { AuthButton } from '../AuthButton';
import ProductsMegaMenu from './ProductsMegaMenu';
import MockupsMegaMenu from './MockupsMegaMenu';
import AccessoriesMegaMenu from './AccessoriesMegaMenu';
import ApparelMegaMenu from './ApparelMegaMenu';
import PrintMegaMenu from './PrintMegaMenu';
import PlaymatsMegaMenu from './PlaymatsMegaMenu';

const navigationItems = [
  { 
    name: 'Dashboard', 
    href: '/dashboard', 
    authRequired: true,
    icon: '🏠',
    description: 'Overview'
  },
  { 
    name: 'Generate', 
    href: '/generate', 
    authRequired: true,
    icon: '✨',
    description: 'Create AI Art'
  },
  { 
    name: 'Gallery', 
    href: '/gallery', 
    authRequired: true,
    icon: '🎨',
    description: 'Your Creations'
  },
  { 
    name: 'Mockups', 
    href: '/mockup', 
    authRequired: true,
    icon: '📱',
    description: 'Product Design'
  },
];

export default function MainNavigation() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isAuthenticated = status === 'authenticated' && session;
  const isHomePage = pathname === '/';

  return (
    <header className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 backdrop-blur-md border-b border-white/10 sticky top-0 z-50 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Browse Products */}
          <div className="flex items-center space-x-8">
            <div className="flex-shrink-0">
              <Link href={isAuthenticated ? '/dashboard' : '/'} className="group flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300">
                  <span className="text-white font-bold text-sm">AI</span>
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                    DreamBeesArt
                  </h1>
                  <p className="text-xs text-gray-400 -mt-1">AI Mood Boards</p>
                </div>
              </Link>
            </div>

            {/* Products MegaMenu - Next to logo for non-authenticated users */}
            {!isAuthenticated && (
              <div className="hidden md:block">
                <ProductsMegaMenu />
              </div>
            )}
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {/* Show navigation for authenticated users */}
            {isAuthenticated && (
              <>
                {/* Main Navigation Items */}
                {navigationItems.map((item) => {
                  const isActive = pathname === item.href ||
                    (item.href === '/mockup' && pathname.startsWith('/mockup'));

                  // Special handling for Mockups - use mega menu
                  if (item.name === 'Mockups') {
                    return (
                      <div key={item.name} className="relative">
                        <div className={`group relative ${
                          isActive
                            ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-200 shadow-lg border border-purple-500/30 rounded-xl'
                            : ''
                        }`}>
                          <MockupsMegaMenu />
                          {isActive && (
                            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                          )}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`group relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 ${
                        isActive
                          ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-200 shadow-lg border border-purple-500/30'
                          : 'text-gray-300 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{item.icon}</span>
                        <div>
                          <div className="font-semibold">{item.name}</div>
                          <div className="text-xs opacity-70">{item.description}</div>
                        </div>
                      </div>
                      {isActive && (
                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                      )}
                    </Link>
                  );
                })}

                {/* Separator */}
                <div className="h-6 w-px bg-white/20"></div>
              </>
            )}

            {/* Parent Category Mega Menus - Show for both authenticated and non-authenticated users */}
            <AccessoriesMegaMenu />
            <ApparelMegaMenu />
            <PrintMegaMenu />
            <PlaymatsMegaMenu />
          </nav>

          {/* Auth Section */}
          <div className="flex items-center space-x-4">
            {!isAuthenticated && !isHomePage && (
              <>
                <Link
                  href="/auth/signin"
                  className="text-gray-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-white/10"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/signin"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 px-6 py-2 rounded-xl text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-purple-500/25 hover:scale-105 border border-white/20"
                >
                  Get Started
                </Link>
              </>
            )}
            
            {isAuthenticated && <AuthButton />}

            {/* Mobile menu button */}
            <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <svg
                  className={`h-6 w-6 transition-transform duration-300 ${isMenuOpen ? 'rotate-90' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/10 pt-4 pb-4 backdrop-blur-sm">
            <div className="space-y-2">
              {/* Products link for mobile (non-authenticated users) */}
              {!isAuthenticated && (
                <Link
                  href="/products"
                  className="block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 text-gray-300 hover:text-white hover:bg-white/10"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">📱</span>
                    <div>
                      <div className="font-semibold">Browse Products</div>
                      <div className="text-xs opacity-70">View all mockup options</div>
                    </div>
                  </div>
                </Link>
              )}
              
              {/* Authenticated user navigation */}
              {isAuthenticated && navigationItems.map((item) => {
                const isActive = pathname === item.href || 
                  (item.href === '/mockup' && pathname.startsWith('/mockup'));
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-200 border border-purple-500/30'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{item.icon}</span>
                      <div>
                        <div className="font-semibold">{item.name}</div>
                        <div className="text-xs opacity-70">{item.description}</div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
