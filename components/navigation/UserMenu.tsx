'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function UserMenu() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!session) {
    return null;
  }

  const userInitials = session.user?.name
    ?.split(' ')
    .map(name => name[0])
    .join('')
    .toUpperCase() || 'U';

  const quickActions = [
    { name: 'Dashboard', href: '/dashboard', icon: '🏠', description: 'Overview & Stats' },
    { name: 'Generate', href: '/generate', icon: '✨', description: 'Create AI Art' },
    { name: 'Gallery', href: '/gallery', icon: '🎨', description: 'Your Creations' },
    { name: 'Mockups', href: '/mockup', icon: '📱', description: 'Product Design' },
  ];

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center space-x-2 p-2 rounded-xl hover:bg-white/10 transition-all duration-300 border border-transparent hover:border-white/20"
      >
        <div className="relative">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 text-white rounded-xl flex items-center justify-center text-sm font-bold shadow-lg group-hover:scale-105 transition-all duration-300">
            {session.user?.image ? (
              <img
                src={session.user.image}
                alt={session.user.name || 'User'}
                className="w-10 h-10 rounded-xl object-cover"
              />
            ) : (
              userInitials
            )}
          </div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full border-2 border-slate-900"></div>
        </div>
        
        <div className="hidden sm:block text-left">
          <p className="text-sm font-semibold text-white">
            {session.user?.name?.split(' ')[0] || 'User'}
          </p>
          <p className="text-xs text-gray-300 -mt-0.5">
            Creator
          </p>
        </div>

        <svg
          className={`w-4 h-4 text-gray-300 transition-all duration-300 ${isOpen ? 'rotate-180 text-white' : 'group-hover:text-white'}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-purple-100/50 py-2 z-50 transform origin-top-right animate-in slide-in-from-top-5 duration-300">
          {/* User Info Header */}
          <div className="px-6 py-4 border-b border-gradient-to-r from-purple-100 to-pink-100">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 text-white rounded-xl flex items-center justify-center text-lg font-bold shadow-lg">
                {session.user?.image ? (
                  <img
                    src={session.user.image}
                    alt={session.user.name || 'User'}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                ) : (
                  userInitials
                )}
              </div>
              <div className="flex-1">
                <p className="text-base font-bold text-slate-800">
                  {session.user?.name || 'User'}
                </p>
                <p className="text-sm text-slate-500 truncate">
                  {session.user?.email}
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full"></div>
                  <span className="text-xs text-emerald-600 font-medium">Online</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="py-2">
            <div className="px-4 py-2">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Quick Actions</h3>
            </div>
            {quickActions.map((item) => {
              const isActive = pathname === item.href || (item.href === '/mockup' && pathname.startsWith('/mockup'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center px-4 py-3 mx-2 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-200/50' 
                      : 'hover:bg-slate-50 hover:scale-[1.02]'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                    isActive 
                      ? 'bg-gradient-to-r from-purple-400 to-pink-400 text-white shadow-lg' 
                      : 'bg-slate-100 group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:text-white'
                  }`}>
                    <span className="text-lg">{item.icon}</span>
                  </div>
                  <div className="ml-3 flex-1">
                    <p className={`text-sm font-semibold ${isActive ? 'text-purple-700' : 'text-slate-700 group-hover:text-slate-900'}`}>
                      {item.name}
                    </p>
                    <p className={`text-xs ${isActive ? 'text-purple-500' : 'text-slate-500'}`}>
                      {item.description}
                    </p>
                  </div>
                  {isActive && (
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Sign Out */}
          <div className="border-t border-slate-100 pt-2 mt-2">
            <button
              onClick={() => {
                setIsOpen(false);
                signOut({ callbackUrl: '/' });
              }}
              className="group flex items-center w-full px-4 py-3 mx-2 rounded-xl text-red-600 hover:bg-red-50 hover:scale-[1.02] transition-all duration-300"
            >
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors duration-300">
                <span className="text-lg">🚪</span>
              </div>
              <div className="ml-3 flex-1 text-left">
                <p className="text-sm font-semibold">Sign Out</p>
                <p className="text-xs text-red-400">See you later!</p>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}