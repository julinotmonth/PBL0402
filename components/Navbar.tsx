'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path ? 'bg-blue-700' : '';
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold">
            🚗 Car CRUDS - Next.js
          </Link>
          
          <div className="flex space-x-1">
            <Link
              href="/"
              className={`px-4 py-2 rounded hover:bg-blue-700 transition ${isActive('/')}`}
            >
              Home
            </Link>
            <Link
              href="/cars/create"
              className={`px-4 py-2 rounded hover:bg-blue-700 transition ${isActive('/cars/create')}`}
            >
              Create
            </Link>
            <Link
              href="/cars/update"
              className={`px-4 py-2 rounded hover:bg-blue-700 transition ${isActive('/cars/update')}`}
            >
              Update
            </Link>
            <Link
              href="/cars/delete"
              className={`px-4 py-2 rounded hover:bg-blue-700 transition ${isActive('/cars/delete')}`}
            >
              Delete
            </Link>
            <Link
              href="/cars/search"
              className={`px-4 py-2 rounded hover:bg-blue-700 transition ${isActive('/cars/search')}`}
            >
              Search
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}