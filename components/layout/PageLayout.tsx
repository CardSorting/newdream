'use client';

import React from 'react';

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '7xl';
  padding?: boolean;
  variant?: 'default' | 'gradient' | 'minimal';
}

const maxWidthClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md', 
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '7xl': 'max-w-7xl'
};

const backgroundVariants = {
  default: 'bg-gradient-to-br from-slate-50 via-purple-50/20 to-slate-50',
  gradient: 'bg-gradient-to-br from-purple-50 via-pink-50/30 to-orange-50/20',
  minimal: 'bg-white'
};

export default function PageLayout({ 
  children, 
  className = '', 
  maxWidth = '7xl',
  padding = true,
  variant = 'default'
}: PageLayoutProps) {
  const maxWidthClass = maxWidthClasses[maxWidth];
  const backgroundClass = backgroundVariants[variant];
  const paddingClasses = padding ? 'py-8 sm:px-6 lg:px-8' : '';
  
  return (
    <div className={`min-h-screen ${backgroundClass} relative ${className}`}>
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.05),transparent_50%)] pointer-events-none"></div>
      
      <main className={`${maxWidthClass} mx-auto ${paddingClasses} relative z-10`}>
        {children}
      </main>
    </div>
  );
}