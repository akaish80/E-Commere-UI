import React from 'react'
import type { Product } from '../../types'
import { ProductCard } from './ProductCard'
import { cn } from '../../lib/utils'

export interface ProductGridProps {
  products: Product[]
  onAddToCart?: (product: Product) => void
  onToggleFavorite?: (product: Product) => void
  onProductClick?: (product: Product) => void
  favoriteIds?: string[]
  className?: string
  columns?: {
    default?: number
    sm?: number
    md?: number
    lg?: number
    xl?: number
  }
  showQuickAdd?: boolean
  isLoading?: boolean
  emptyMessage?: string
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onAddToCart,
  onToggleFavorite,
  onProductClick,
  favoriteIds = [],
  className,
  columns = {
    default: 1,
    sm: 2,
    md: 3,
    lg: 4,
    xl: 5,
  },
  showQuickAdd = true,
  isLoading = false,
  emptyMessage = 'No products found',
}) => {
  const gridCols = cn(
    'grid gap-4',
    columns.default === 1 && 'grid-cols-1',
    columns.default === 2 && 'grid-cols-2',
    columns.default === 3 && 'grid-cols-3',
    columns.default === 4 && 'grid-cols-4',
    columns.sm && `sm:grid-cols-${columns.sm}`,
    columns.md && `md:grid-cols-${columns.md}`,
    columns.lg && `lg:grid-cols-${columns.lg}`,
    columns.xl && `xl:grid-cols-${columns.xl}`,
  )

  if (isLoading) {
    return (
      <div className={cn(gridCols, className)}>
        {[...Array(8)].map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-4 text-6xl">📦</div>
        <h3 className="mb-2 text-lg font-semibold text-gray-900">{emptyMessage}</h3>
        <p className="text-gray-600">Try adjusting your search or filters</p>
      </div>
    )
  }

  return (
    <div className={cn(gridCols, className)}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onToggleFavorite={onToggleFavorite}
          onProductClick={onProductClick}
          isFavorite={favoriteIds.includes(product.id)}
          showQuickAdd={showQuickAdd}
        />
      ))}
    </div>
  )
}

const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-card">
      <div className="aspect-square bg-gray-200 animate-pulse" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-1/3" />
        <div className="h-5 bg-gray-200 rounded animate-pulse w-3/4" />
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-4 w-4 bg-gray-200 rounded animate-pulse" />
          ))}
        </div>
        <div className="h-6 bg-gray-200 rounded animate-pulse w-1/2" />
      </div>
    </div>
  )
}