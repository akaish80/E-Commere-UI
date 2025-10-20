import React, { useState } from 'react'
import { Search, ShoppingCart, User, Heart, Menu, X } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Button } from '../ui/Button'

export interface NavigationProps {
  cartItemCount?: number
  favoriteCount?: number
  onCartClick?: () => void
  onFavoriteClick?: () => void
  onSearchSubmit?: (query: string) => void
  onLogoClick?: () => void
  onUserClick?: () => void
  className?: string
  logo?: React.ReactNode
  categories?: string[]
  onCategoryClick?: (category: string) => void
}

export const Navigation: React.FC<NavigationProps> = ({
  cartItemCount = 0,
  favoriteCount = 0,
  onCartClick,
  onFavoriteClick,
  onSearchSubmit,
  onLogoClick,
  onUserClick,
  className,
  logo,
  categories = [],
  onCategoryClick,
}) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearchSubmit?.(searchQuery.trim())
  }

  return (
    <header className={cn('bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50', className)}>
      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 hover:bg-gray-100 transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-gray-600" />
              ) : (
                <Menu className="h-6 w-6 text-gray-600" />
              )}
            </Button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={onLogoClick}
              className="flex items-center text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors duration-200"
            >
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                  E
                </div>
                <span className="hidden sm:block">{logo || 'E-Commerce'}</span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:space-x-1">
            {categories.slice(0, 5).map((category) => (
              <button
                key={category}
                onClick={() => onCategoryClick?.(category)}
                className="text-gray-600 hover:text-gray-900 hover:bg-gray-50 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg"
              >
                {category}
              </button>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-4">
            <form onSubmit={handleSearchSubmit} className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white outline-none transition-all duration-200 shadow-sm"
              />
            </form>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-1">
            {/* Favorites */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onFavoriteClick}
              className="relative p-2 hover:bg-gray-100 transition-colors duration-200"
            >
              <Heart className="h-5 w-5 text-gray-600" />
              {favoriteCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-xs font-semibold text-white flex items-center justify-center shadow-sm">
                  {favoriteCount > 99 ? '99+' : favoriteCount}
                </span>
              )}
            </Button>

            {/* Cart */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onCartClick}
              className="relative p-2 hover:bg-gray-100 transition-colors duration-200"
            >
              <ShoppingCart className="h-5 w-5 text-gray-600" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-blue-600 text-xs font-semibold text-white flex items-center justify-center shadow-sm">
                  {cartItemCount > 99 ? '99+' : cartItemCount}
                </span>
              )}
            </Button>

            {/* User */}
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onUserClick}
              className="p-2 hover:bg-gray-100 transition-colors duration-200"
            >
              <User className="h-5 w-5 text-gray-600" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white shadow-lg">
          <nav className="px-4 pt-3 pb-4 space-y-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  onCategoryClick?.(category)
                  setIsMobileMenuOpen(false)
                }}
                className="block w-full text-left px-4 py-3 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200 border border-transparent hover:border-gray-200"
              >
                {category}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}