export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  images?: string[]
  category: string
  brand: string
  rating?: number
  reviewCount?: number
  inStock: boolean
  tags?: string[]
  variants?: ProductVariant[]
}

export interface ProductVariant {
  id: string
  name: string
  value: string
  price?: number
  inStock: boolean
}

export interface CartItem {
  id: string
  product: Product
  quantity: number
  selectedVariants?: { [key: string]: string }
}

export interface Cart {
  items: CartItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface ShippingAddress {
  id?: string
  firstName: string
  lastName: string
  company?: string
  address1: string
  address2?: string
  city: string
  state: string
  zipCode: string
  country: string
  phone?: string
}

export interface PaymentMethod {
  id: string
  type: 'credit_card' | 'paypal' | 'apple_pay' | 'google_pay'
  last4?: string
  brand?: string
  expiryMonth?: number
  expiryYear?: number
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  shippingAddress: ShippingAddress
  paymentMethod: PaymentMethod
  subtotal: number
  shipping: number
  tax: number
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  createdAt: Date
  updatedAt: Date
}

export interface FilterOptions {
  categories: string[]
  brands: string[]
  priceRange: [number, number]
  rating: number
  inStock: boolean
}

export interface SortOption {
  value: string
  label: string
}