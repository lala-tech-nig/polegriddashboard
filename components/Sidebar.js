"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/landlords", label: "Landlords Form" },
    { href: "/organizations", label: "Organizations Form" },
    { href: "/contact", label: "Contact Form" },
  ];

  return (
    <>
      {/* Mobile Hamburger */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-green-700 text-white fixed w-full z-50">
        <h1 className="text-2xl font-bold tracking-wide">Polegrid</h1>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-3xl focus:outline-none"
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-screen w-64 bg-green-700 text-white p-6
          transform lg:translate-x-0 transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 z-40
        `}
      >
        {/* Logo */}
        <h1 className="text-3xl font-bold mb-10 tracking-wide lg:block hidden">
          Polegrid
        </h1>

        {/* Navigation */}
        <nav className="space-y-4 text-lg">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  block px-4 py-2 rounded-lg transition-all duration-200
                  ${isActive ? "bg-green-900 font-semibold" : "hover:bg-green-600 hover:scale-105"}
                  cursor-pointer
                `}
                onClick={() => setIsOpen(false)} // close menu on mobile click
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Overlay for mobile when sidebar is open */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/30 lg:hidden z-30"
        />
      )}
    </>
  );
}
