'use client'

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChefHat, Droplets, Plus, BookOpen, LogOut, LogIn } from 'lucide-react';
import { useAuth } from '@/app/context/AuthContext';

export default function Navbar() {
  const [isCreateMenuOpen, setCreateMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();
  const router = useRouter()

  const toggleCreateMenu = () => {
    if (user) {
      setCreateMenuOpen(!isCreateMenuOpen);
    } else {
      router.push("/auth/login")
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setCreateMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
    const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
    return (
      <Link
        href={href}
        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
          isActive
            ? 'text-green-600 bg-green-50'
            : 'text-gray-600 hover:bg-gray-100'
        }`}>
        {children}
      </Link>
    );
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-gray-800">
              <ChefHat className="w-7 h-7 text-green-600" />
              <span>Freshot Kitchen</span>
            </Link>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center space-x-6">
              <Link href="/recipes" className="flex items-center space-x-2">
                <ChefHat className="h-6 w-6" />
                <span className="font-bold">Recipes</span>
              </Link>
              <Link href="/ingredients" className="flex items-center space-x-2">
                <Droplets className="h-6 w-6" />
                <span>Ingredients</span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative" ref={menuRef}>
                <button
                  onClick={toggleCreateMenu}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
                >
                  <Plus className="w-5 h-5" />
                  <span>Create</span>
                </button>
                {isCreateMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5">
                    <Link href="/recipes/new">
                      <span className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        <BookOpen className="w-5 h-5 text-green-500" />
                        <span>New Recipe</span>
                      </span>
                    </Link>
                    <Link href="/ingredients/new">
                      <span className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        <Droplets className="w-5 h-5 text-green-500" />
                        <span>New Ingredient</span>
                      </span>
                    </Link>
                  </div>
                )}
              </div>
              {user ? (
                <button
                  onClick={logout}
                  className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              ) : (
                <Link href="/auth/login">
                  <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105">
                    <LogIn className="w-5 h-5" />
                    <span>Login</span>
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
