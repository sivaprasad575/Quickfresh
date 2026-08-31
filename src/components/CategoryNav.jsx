import React from 'react';
import { 
  Sparkles, 
  Carrot, 
  Salad, 
  Apple, 
  Milk, 
  Wheat, 
  PackageCheck,
  Flame
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useCart } from '../context/CartContext';

const getCategoryIcon = (iconName) => {
  switch (iconName) {
    case 'Carrot': return <Carrot size={18} />;
    case 'Salad': return <Salad size={18} />;
    case 'Apple': return <Apple size={18} />;
    case 'Milk': return <Milk size={18} />;
    case 'Wheat': return <Wheat size={18} />;
    case 'PackageCheck': return <PackageCheck size={18} />;
    case 'Sparkle':
    case 'Sparkles':
    default:
      return <Sparkles size={18} />;
  }
};

export const CategoryNav = () => {
  const { selectedCategory, setSelectedCategory, setSearchQuery } = useCart();

  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    setSearchQuery(''); // clear text search when jumping to category
  };

  return (
    <nav className="category-nav-wrapper" aria-label="Product Categories">
      <div className="category-nav-scroll">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              className={`cat-pill-btn ${isActive ? 'active' : ''}`}
              onClick={() => handleCategoryClick(cat.id)}
            >
              {getCategoryIcon(cat.icon)}
              <span>{cat.name}</span>
              {cat.badge && (
                <span className="cat-pill-badge">{cat.badge}</span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
