'use client'

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChefHat, Droplets, Plus, BookOpen, LogIn } from 'lucide-react';
import { useAuth } from '@/app/context/AuthContext';
import { UserMenu } from '@/components/UserMenu';

export default function Navbar() {
  const [isCreateMenuOpen, setCreateMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-gray-800">
              <ChefHat className="w-7 h-7 text-green-600" />
              <span>Freshot Kitchen</span>
            </Link>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center space-x-6">
              <NavLink href="/recipes">
                <BookOpen className="w-5 h-5" />
                <span>Recipes</span>
              </NavLink>
              <NavLink href="/ingredients">
                <Droplets className="w-5 h-5" />
                <span>Ingredients</span>
              </NavLink>
            </div>
            <div className="flex items-center gap-4">
              {user ? (
                <UserMenu />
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
