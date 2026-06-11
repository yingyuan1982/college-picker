"use client";

import Link from "next/link";
import { AcademicCapIcon } from "@heroicons/react/24/solid";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-primary-600 hover:text-primary-700">
          <AcademicCapIcon className="h-8 w-8" />
          <span className="font-display text-xl font-bold">College Picker</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-primary-600 transition-colors">
            Search
          </Link>
          <Link href="/compare" className="hover:text-primary-600 transition-colors">
            Compare
          </Link>
        </nav>
      </div>
    </header>
  );
}
