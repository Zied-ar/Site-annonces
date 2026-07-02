"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/annonces", label: "Annonces" },
  { href: "/publier", label: "Publier" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm relative z-40">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" onClick={closeMenu} className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-white font-bold font-itim">
            B
          </div>
          <span className="font-itim text-lg text-gray-800">Ballouchi</span>
        </Link>

        {/* Menu desktop */}
        <ul className="hidden md:flex items-center gap-2 font-montserrat">
          {links.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? "text-primary"
                      : "text-gray-600 hover:text-primary hover:bg-primary/10"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Bouton connexion desktop */}
        <button className="hidden md:block bg-secondary text-white text-sm font-montserrat font-medium px-4 py-2 rounded-md hover:bg-secondary/90 transition-colors duration-300">
          Connexion
        </button>

        {/* Bouton hamburger mobile */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          className="md:hidden p-2 text-gray-700"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menu mobile deroulant */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out bg-white border-t border-gray-100 ${
          menuOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4 font-montserrat">
          {links.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={closeMenu}
                  className={`block px-4 py-3 rounded-md text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-gray-600 hover:text-primary hover:bg-primary/10"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
          <li>
            <button
              onClick={closeMenu}
              className="w-full mt-2 bg-secondary text-white text-sm font-montserrat font-medium px-4 py-2.5 rounded-md hover:bg-secondary/90 transition-colors duration-300"
            >
              Connexion
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}