import React from 'react'
import { Heart, Star, ShoppingCart } from 'lucide-react'
import type { Product } from '../../types'
import { cn, formatPrice } from '../../lib/utils'
import { Button } from '../ui/Button'

export interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
  onToggleFavorite?: (product: Product) => void
  onProductClick?: (product: Product) => void
  isFavorite?: boolean
  className?: string
  showQuickAdd?: boolean
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onToggleFavorite,
  onProductClick,
  isFavorite = false,
  className,
  showQuickAdd = true,
}) => {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price
  const discountPercentage = hasDiscount 
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0

  return (
    <div className={cn('group relative overflow-hidden rounded-xl bg-white shadow-sm border border-gray-200 transition-all duration-300 hover:shadow-xl hover:border-gray-300 hover:-translate-y-1', className)}>
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Discount Badge */}
        {hasDiscount && (
          <div className="absolute left-2 top-2 rounded-full bg-red-500 px-2 py-1 text-xs font-semibold text-white">
            -{discountPercentage}%
          </div>
        )}
        
        {/* Out of Stock Overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-semibold">Out of Stock</span>
          </div>
        )}
        
        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            onToggleFavorite?.(product)
          }}
          className="absolute right-2 top-2 rounded-full bg-white/90 backdrop-blur-sm p-2 shadow-lg transition-all duration-200 hover:bg-white hover:scale-110"
        >
          <Heart
            className={cn('h-4 w-4 transition-colors', isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600 hover:text-red-500')}
          />
        </button>
        
        {/* Quick Add Button */}
        {showQuickAdd && product.inStock && (
          <div className="absolute bottom-2 left-2 right-2 translate-y-2 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
            <Button
              onClick={(e) => {
                e.stopPropagation()
                onAddToCart?.(product)
              }}
              className="w-full"
              size="sm"
              leftIcon={<ShoppingCart className="h-4 w-4" />}
            >
              Quick Add
            </Button>
          </div>
        )}
      </div>
      
      {/* Product Info */}
      <div 
        className="cursor-pointer p-4"
        onClick={() => onProductClick?.(product)}
      >
        <div className="mb-1 text-sm text-gray-600">{product.brand}</div>
        <h3 className="mb-2 font-medium text-gray-900 line-clamp-2">{product.name}</h3>
        
        {/* Rating */}
        {product.rating && (
          <div className="mb-2 flex items-center gap-1">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    'h-4 w-4',
                    i < Math.floor(product.rating!)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  )}
                />
              ))}
            </div>
            {product.reviewCount && (
              <span className="text-sm text-gray-600">({product.reviewCount})</span>
            )}
          </div>
        )}
        
        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-gray-900">
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-gray-500 line-through">
              {formatPrice(product.originalPrice!)}
            </span>
          )}
        </div>
        
        {/* Tags */}
        {product.tags && product.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {product.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}