'use client'

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-green-600">
              Food Bot Recipes
            </Link>
          </div>
          <div className="flex items-center">
            <Link href="/recipes">
              <button className="text-gray-600 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Recipes</button>
            </Link>
            <Link href="/recipes/new">
              <button className="ml-4 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300">Create Recipe</button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
