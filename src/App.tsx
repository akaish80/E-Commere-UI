import { useState } from 'react'
import { Navigation } from './components/layout/Navigation'
import { ProductGrid } from './components/ecommerce/ProductGrid'
import { ShoppingCart } from './components/ecommerce/ShoppingCart'
import { CheckoutForm, type CheckoutFormData } from './components/ecommerce/CheckoutForm'
import { sampleProducts, sampleCart, categories } from './data/sampleData'
import type { Product, Cart } from './types'

function App() {
  const [currentView, setCurrentView] = useState<'products' | 'cart' | 'checkout'>('products')
  const [cart] = useState<Cart>(sampleCart)
  const [favorites, setFavorites] = useState<string[]>(['1', '3'])
  const [filteredProducts, setFilteredProducts] = useState(sampleProducts)

  const handleAddToCart = (product: Product) => {
    console.log('Adding to cart:', product.name)
    // Cart logic would go here
  }

  const handleToggleFavorite = (product: Product) => {
    setFavorites(prev => 
      prev.includes(product.id) 
        ? prev.filter(id => id !== product.id)
        : [...prev, product.id]
    )
  }

  const handleSearch = (query: string) => {
    const filtered = sampleProducts.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase())
    )
    setFilteredProducts(filtered)
  }

  const handleCategoryClick = (category: string) => {
    const filtered = sampleProducts.filter(product => product.category === category)
    setFilteredProducts(filtered)
  }

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    console.log('Updating quantity:', itemId, quantity)
    // Update cart logic would go here
  }

  const handleRemoveItem = (itemId: string) => {
    console.log('Removing item:', itemId)
    // Remove item logic would go here
  }

  const handleCheckout = (formData: CheckoutFormData) => {
    console.log('Checkout:', formData)
    // Checkout logic would go here
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        cartItemCount={cart.items.length}
        favoriteCount={favorites.length}
        onCartClick={() => setCurrentView('cart')}
        onFavoriteClick={() => console.log('Show favorites')}
        onSearchSubmit={handleSearch}
        onLogoClick={() => setCurrentView('products')}
        categories={categories}
        onCategoryClick={handleCategoryClick}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'products' && (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                E-Commerce UI Kit
              </h1>
              <p className="text-gray-600">
                A comprehensive component library for modern e-commerce applications
              </p>
            </div>

            <ProductGrid
              products={filteredProducts}
              onAddToCart={handleAddToCart}
              onToggleFavorite={handleToggleFavorite}
              onProductClick={(product) => console.log('View product:', product.name)}
              favoriteIds={favorites}
              columns={{
                default: 1,
                sm: 2,
                md: 3,
                lg: 4,
              }}
            />
          </div>
        )}

        {currentView === 'cart' && (
          <div className="max-w-2xl mx-auto">
            <div className="mb-6">
              <button
                onClick={() => setCurrentView('products')}
                className="text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                ← Continue Shopping
              </button>
            </div>
            <ShoppingCart
              cart={cart}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onCheckout={() => setCurrentView('checkout')}
            />
          </div>
        )}

        {currentView === 'checkout' && (
          <div>
            <div className="mb-6">
              <button
                onClick={() => setCurrentView('cart')}
                className="text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                ← Back to Cart
              </button>
            </div>
            <CheckoutForm
              cart={cart}
              onSubmit={handleCheckout}
            />
          </div>
        )}
      </main>
    </div>
  )
}

export default App
