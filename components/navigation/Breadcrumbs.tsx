'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface BreadcrumbItem {
  name: string;
  href: string;
  icon?: string;
}

const pathMappings: Record<string, { name: string; icon?: string }> = {
  dashboard: { name: 'Dashboard', icon: '🏠' },
  generate: { name: 'Generate', icon: '✨' },
  gallery: { name: 'Gallery', icon: '🎨' },
  mockup: { name: 'Mockups', icon: '📱' },
  accessories: { name: 'Accessories', icon: '📱' },
  apparel: { name: 'Apparel', icon: '👕' },
  print: { name: 'Print', icon: '🖼️' },
  playmats: { name: 'Playmats', icon: '🎲' },
  'phone-case': { name: 'Phone Cases' },
  mug: { name: 'Mugs' },
  magnet: { name: 'Magnets' },
  coasters: { name: 'Coasters' },
  'tote-bag': { name: 'Tote Bags' },
  notebook: { name: 'Notebooks' },
  'pinback-button': { name: 'Pinback Buttons' },
  't-shirt': { name: 'T-Shirts' },
  hoodie: { name: 'Hoodies' },
  sweatshirt: { name: 'Sweatshirts' },
  poster: { name: 'Posters' },
  sticker: { name: 'Stickers' },
  'business-card': { name: 'Business Cards' },
  gaming: { name: 'Gaming Playmats' },
};

export default function Breadcrumbs() {
  const pathname = usePathname();
  
  // Don't show breadcrumbs on home page or auth pages
  if (pathname === '/' || pathname.startsWith('/auth/')) {
    return null;
  }

  const pathSegments = pathname.split('/').filter(segment => segment);
  
  // Don't show breadcrumbs for single-level paths
  if (pathSegments.length <= 1) {
    return null;
  }

  const breadcrumbs: BreadcrumbItem[] = [];
  let currentPath = '';

  // Add Dashboard as the first breadcrumb for authenticated pages
  breadcrumbs.push({
    name: 'Dashboard',
    href: '/dashboard',
    icon: '🏠'
  });

  pathSegments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    
    // Skip dashboard since we already added it
    if (segment === 'dashboard') {
      return;
    }

    const mapping = pathMappings[segment];
    const name = mapping?.name || segment.charAt(0).toUpperCase() + segment.slice(1);
    const icon = mapping?.icon;
    
    breadcrumbs.push({
      name,
      href: currentPath,
      icon
    });
  });

  // Don't show if only dashboard
  if (breadcrumbs.length <= 1) {
    return null;
  }

  return (
    <nav className="bg-gradient-to-r from-slate-50 via-purple-50/30 to-slate-50 border-b border-purple-100/50 backdrop-blur-sm" aria-label="Breadcrumb">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex py-4">
          <ol className="flex items-center space-x-1 text-sm">
            {breadcrumbs.map((breadcrumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              
              return (
                <li key={breadcrumb.href} className="flex items-center">
                  {index > 0 && (
                    <div className="mx-3">
                      <div className="w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                    </div>
                  )}
                  
                  {isLast ? (
                    <div className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full border border-purple-200/50">
                      {breadcrumb.icon && (
                        <span className="text-sm">{breadcrumb.icon}</span>
                      )}
                      <span className="text-purple-700 font-semibold">
                        {breadcrumb.name}
                      </span>
                    </div>
                  ) : (
                    <Link
                      href={breadcrumb.href}
                      className="group flex items-center space-x-2 px-3 py-1.5 rounded-full transition-all duration-300 hover:bg-white/50 hover:shadow-sm border border-transparent hover:border-purple-200/50"
                    >
                      {breadcrumb.icon && (
                        <span className="text-sm group-hover:scale-110 transition-transform duration-300">{breadcrumb.icon}</span>
                      )}
                      <span className="text-slate-600 group-hover:text-purple-600 font-medium transition-colors duration-300">
                        {breadcrumb.name}
                      </span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </nav>
  );
}