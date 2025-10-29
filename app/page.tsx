'use client'

import Link from 'next/link';
import { Bean, CookingPot, Droplets, Wheat } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-green-900">Welcome to Your Kitchen</h1>
        <p className="mt-4 text-xl text-gray-600">Manage your recipes and ingredients with ease.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Link href="/recipes">
          <div className="group block bg-white rounded-2xl shadow-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 p-8 text-center">
            <CookingPot className="w-16 h-16 mx-auto group-hover:text-green-600 transition-colors duration-300" />
            <h2 className="mt-6 text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">Manage Recipes</h2>
            <p className="mt-2 text-gray-600">Browse, create, and edit your favorite recipes.</p>
          </div>
        </Link>
        <Link href="/ingredients">
          <div className="group block bg-white rounded-2xl shadow-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 p-8 text-center">
            <div className="flex items-center justify-center">
              <Bean className="w-16 h-16 group-hover:text-amber-800 transition-colors duration-300" />
              <Wheat className="w-16 h-16 group-hover:text-amber-600 transition-colors duration-300" />
            </div>
            <h2 className="mt-6 text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">Manage Ingredients</h2>
            <p className="mt-2 text-gray-600">Keep track of all your kitchen ingredients.</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
