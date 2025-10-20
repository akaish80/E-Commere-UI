# E-Commerce UI Kit

A comprehensive, modern React component library built with TypeScript and Tailwind CSS for creating stunning e-commerce applications.

## 🚀 Features

- **Complete Component Library**: Pre-built components for all e-commerce needs
- **TypeScript Support**: Full type safety and excellent developer experience
- **Modern Design System**: Consistent design tokens and theming with Tailwind CSS
- **Responsive Design**: Mobile-first approach with responsive layouts
- **Accessibility**: WCAG compliant components with proper ARIA attributes
- **Performance Optimized**: Tree-shakeable components with minimal bundle size

## 📦 Components

### Core UI Components
- **Button**: Versatile button component with multiple variants and sizes
- **Forms**: Input fields, selects, checkboxes, and form validation

### E-commerce Specific Components
- **ProductCard**: Beautiful product display cards with ratings, pricing, and quick actions
- **ProductGrid**: Responsive grid layout for product listings with loading states
- **ShoppingCart**: Full-featured shopping cart with quantity controls and totals
- **CheckoutForm**: Multi-step checkout process with form validation
- **Navigation**: E-commerce header with search, cart, and user actions

### Layout Components
- **Navigation**: Responsive navigation header with mobile menu support

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **PostCSS** - CSS processing

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd E-Commerce_UI
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📖 Usage

### Basic Example

```tsx
import { ProductCard, Button } from './src'

function App() {
  const product = {
    id: '1',
    name: 'Premium Headphones',
    price: 299.99,
    image: '/headphones.jpg',
    category: 'Electronics',
    brand: 'AudioTech',
    rating: 4.5,
    reviewCount: 128,
    inStock: true,
  }

  return (
    <div className="p-4">
      <ProductCard
        product={product}
        onAddToCart={(product) => console.log('Added to cart:', product)}
        onToggleFavorite={(product) => console.log('Toggled favorite:', product)}
      />
    </div>
  )
}
```

### Component Props

All components are fully typed with TypeScript. Check the component files for detailed prop interfaces.

## 🎨 Design System

### Colors

The design system includes a comprehensive color palette:

- **Primary**: Blue tones for main actions and branding
- **Secondary**: Gray tones for secondary content
- **Accent**: Red tones for alerts and important actions

### Typography

- **Font Family**: Inter (Google Fonts)
- **Font Weights**: 300, 400, 500, 600, 700

### Spacing

Consistent spacing scale using Tailwind's spacing system with custom additions.

## 📱 Responsive Design

All components are built with mobile-first responsive design:

- **Mobile**: 320px+
- **Tablet**: 768px+
- **Desktop**: 1024px+
- **Large Desktop**: 1280px+

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels and attributes
- Keyboard navigation support
- Screen reader friendly
- Color contrast compliance

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the beautiful icons
- [Unsplash](https://unsplash.com/) for the sample product images
- [React](https://reactjs.org/) for the amazing framework

## 📞 Support

If you have any questions or need help getting started, please:

1. Check the documentation above
2. Look through existing issues on GitHub
3. Create a new issue if needed

---

Built with ❤️ for the e-commerce community
