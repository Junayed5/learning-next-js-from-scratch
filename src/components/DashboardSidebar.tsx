"use client";
import Link from "next/link";
import { useState } from "react";

export default function DashboardSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-gray-900 text-white p-2 rounded"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Overlay (mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white transform transition-transform duration-300 z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0`}
      >
        {/* Logo */}
        <div className="p-4 text-2xl font-bold border-b border-gray-700">
          Dashboard
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-2">
          <Link href="/" className="block px-3 py-2 rounded hover:bg-gray-800">
            🏠 Home
          </Link>
          <Link href="/products" className="block px-3 py-2 rounded hover:bg-gray-800">
            📦 Products
          </Link>
          <Link href="/orders" className="block px-3 py-2 rounded hover:bg-gray-800">
            🧾 Orders
          </Link>
          <Link href="/users" className="block px-3 py-2 rounded hover:bg-gray-800">
            👥 Users
          </Link>
          <Link href="/settings" className="block px-3 py-2 rounded hover:bg-gray-800">
            ⚙️ Settings
          </Link>
        </nav>
      </div>
    </>
  );
}
