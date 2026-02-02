'use client'

import Link from 'next/link'
import { ShoppingCart, User, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-primary">Ansor NU</h1>
              <p className="text-xs text-muted-foreground">Nahdlatul Ulama</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary font-medium text-sm transition-colors">
              Beranda
            </Link>
            <Link href="/products" className="text-foreground hover:text-primary font-medium text-sm transition-colors">
              Produk
            </Link>
            <Link href="/checkout" className="text-foreground hover:text-primary font-medium text-sm transition-colors">
              Checkout
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary font-medium text-sm transition-colors">
              Tentang Ansor
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative p-2 hover:bg-secondary rounded-lg transition-colors">
              <ShoppingCart size={20} className="text-primary" />
              <span className="absolute top-1 right-1 w-4 h-4 bg-accent text-white text-xs rounded-full flex items-center justify-center font-bold">
                0
              </span>
            </Link>

            <Link href="/account" className="p-2 hover:bg-secondary rounded-lg transition-colors hidden sm:block">
              <User size={20} className="text-primary" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-border">
            <Link href="/" className="block px-4 py-2 text-foreground hover:bg-secondary font-medium text-sm">
              Beranda
            </Link>
            <Link href="/products" className="block px-4 py-2 text-foreground hover:bg-secondary font-medium text-sm">
              Produk
            </Link>
            <Link href="/checkout" className="block px-4 py-2 text-foreground hover:bg-secondary font-medium text-sm">
              Checkout
            </Link>
            <Link href="/about" className="block px-4 py-2 text-foreground hover:bg-secondary font-medium text-sm">
              Tentang Ansor
            </Link>
            <Link href="/account" className="block px-4 py-2 text-foreground hover:bg-secondary font-medium text-sm sm:hidden">
              Akun
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
