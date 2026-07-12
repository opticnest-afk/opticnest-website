import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ShoppingBag, Check, RefreshCw } from 'lucide-react';
import type { CartItem } from './CartDrawer';

// Import local premium image assets
import everydayFrames from '../assets/everyday_frames.png';
import luxuryFrames from '../assets/luxury_frames.png';
import designerSunglasses from '../assets/designer_sunglasses.png';
import contactLenses from '../assets/contact_lenses.png';
import aestheticFrameAngleV2 from '../assets/aesthetic_frame_angle_v2.png';
import metaSmartGlasses from '../assets/meta_smart_glasses.png';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'luxury' | 'everyday' | 'sunglasses' | 'lenses';
  price: number;
  image: string;
  shape: 'Round' | 'Square' | 'Cat-Eye' | 'Aviator' | 'Geometric';
  type: 'Rimless' | 'Full Rim' | 'Browline' | 'Contact Lens';
  description: string;
}

const SEED_PRODUCTS: Product[] = [
  {
    id: 'cartier-c-decor',
    name: 'C Décor Rimless Signature',
    brand: 'Cartier',
    category: 'luxury',
    price: 85000,
    image: luxuryFrames,
    shape: 'Geometric',
    type: 'Rimless',
    description: 'Gold-plated titanium temple connections with Cartier C décor engraving and hand-polished custom bevel lenses.'
  },
  {
    id: 'oliver-peoples-gregory',
    name: 'Gregory Peck Round',
    brand: 'Oliver Peoples',
    category: 'luxury',
    price: 38000,
    image: aestheticFrameAngleV2,
    shape: 'Round',
    type: 'Full Rim',
    description: 'Classic vintage design crafted in custom tortoise acetate. Inspired by the signature style in To Kill a Mockingbird.'
  },
  {
    id: 'tom-ford-tf5634',
    name: 'FT5634 Block Rectangular',
    brand: 'Tom Ford',
    category: 'luxury',
    price: 42000,
    image: luxuryFrames,
    shape: 'Square',
    type: 'Full Rim',
    description: 'Black acetate frame with signature metal T logo detailing on the temples. Modern, bold silhouette.'
  },
  {
    id: 'rayban-clubmaster',
    name: 'Clubmaster Classic',
    brand: 'Ray-Ban',
    category: 'everyday',
    price: 12500,
    image: everydayFrames,
    shape: 'Round',
    type: 'Browline',
    description: 'The retro browline masterpiece. Elegant tortoiseshell frame combined with gold metal highlights.'
  },
  {
    id: 'oakley-pitchman-r',
    name: 'Pitchman R Carbon',
    brand: 'Oakley',
    category: 'everyday',
    price: 16000,
    image: everydayFrames,
    shape: 'Round',
    type: 'Full Rim',
    description: 'Ultra-lightweight carbon fiber temples paired with high-durability O-Matter fronts. Dynamic sports-luxury.'
  },
  {
    id: 'vogue-vo5326',
    name: 'VO5326 Bold Acetate',
    brand: 'Vogue Eyewear',
    category: 'everyday',
    price: 7500,
    image: everydayFrames,
    shape: 'Cat-Eye',
    type: 'Full Rim',
    description: 'Slim structural cat-eye frames in translucent color acetates. Trendy, chic everyday look.'
  },
  {
    id: 'prada-symbole',
    name: 'Symbole Geometric',
    brand: 'Prada',
    category: 'sunglasses',
    price: 45000,
    image: designerSunglasses,
    shape: 'Geometric',
    type: 'Full Rim',
    description: 'Bold geometric temples featuring the enamel Prada triangle logo. Dark tinted lenses with 100% UV protection.'
  },
  {
    id: 'gucci-gg0036s',
    name: 'GG0036S Glitter Oversized',
    brand: 'Gucci',
    category: 'sunglasses',
    price: 39000,
    image: designerSunglasses,
    shape: 'Round',
    type: 'Full Rim',
    description: 'Oversized rounded frame in green and red glitter acetate. The ultimate statement designer eyewear.'
  },
  {
    id: 'meta-smart-rayban',
    name: 'Ray-Ban Meta Wayfarer',
    brand: 'Meta',
    category: 'sunglasses',
    price: 32900,
    image: metaSmartGlasses,
    shape: 'Square',
    type: 'Full Rim',
    description: 'Smart glasses equipped with 12MP camera, open-ear audio speakers, and real-time AI assistant integration.'
  },
  {
    id: 'acuvue-oasys-1day',
    name: 'Acuvue Oasys 1-Day (30 Pack)',
    brand: 'Acuvue',
    category: 'lenses',
    price: 4500,
    image: contactLenses,
    shape: 'Round',
    type: 'Contact Lens',
    description: 'Daily disposable silicone hydrogel contact lenses. Features Hydraclear Plus technology for dry eye comfort.'
  },
  {
    id: 'dailies-total1',
    name: 'Dailies Total1 (30 Pack)',
    brand: 'Alcon',
    category: 'lenses',
    price: 5200,
    image: contactLenses,
    shape: 'Round',
    type: 'Contact Lens',
    description: 'Water gradient technology creates a cushion of moisture on the lens surface. Near 100% water content at outer edge.'
  },
  {
    id: 'biofinity-monthly',
    name: 'Biofinity Monthly (6 Pack)',
    brand: 'CooperVision',
    category: 'lenses',
    price: 2800,
    image: contactLenses,
    shape: 'Round',
    type: 'Contact Lens',
    description: 'Monthly wear contact lenses made of Aquaform material. Highly breathable, maintaining hydration throughout the month.'
  }
];

interface ProductCatalogProps {
  onAddToCart: (product: any) => void;
  cartItems: CartItem[];
  initialCategory?: 'all' | 'luxury' | 'everyday' | 'sunglasses' | 'lenses';
  onBack?: () => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ onAddToCart, cartItems, initialCategory, onBack }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'luxury' | 'everyday' | 'sunglasses' | 'lenses'>(initialCategory || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedShapes, setSelectedShapes] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [showFilters, setShowFilters] = useState(false);

  React.useEffect(() => {
    if (initialCategory) {
      setActiveTab(initialCategory);
    }
  }, [initialCategory]);

  React.useEffect(() => {
    const handleSetCategory = (e: Event) => {
      const customCat = (e as CustomEvent).detail;
      if (customCat) {
        setActiveTab(customCat);
      }
    };
    window.addEventListener('set-shop-category', handleSetCategory);
    return () => window.removeEventListener('set-shop-category', handleSetCategory);
  }, []);

  // Extract unique filter options
  const brands = useMemo(() => Array.from(new Set(SEED_PRODUCTS.map(p => p.brand))), []);
  const shapes = useMemo(() => Array.from(new Set(SEED_PRODUCTS.map(p => p.shape))), []);
  const types = useMemo(() => Array.from(new Set(SEED_PRODUCTS.map(p => p.type))), []);

  // Filter products based on active filters
  const filteredProducts = useMemo(() => {
    let result = [...SEED_PRODUCTS];

    // Filter by Category Tab
    if (activeTab !== 'all') {
      result = result.filter(p => p.category === activeTab);
    }

    // Filter by Search Query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }

    // Filter by Brand Selection
    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand));
    }

    // Filter by Shape Selection
    if (selectedShapes.length > 0) {
      result = result.filter(p => selectedShapes.includes(p.shape));
    }

    // Filter by Frame Type Selection
    if (selectedTypes.length > 0) {
      result = result.filter(p => selectedTypes.includes(p.type));
    }

    // Sort Products
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [activeTab, searchQuery, selectedBrands, selectedShapes, selectedTypes, sortBy]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const toggleShape = (shape: string) => {
    setSelectedShapes(prev => 
      prev.includes(shape) ? prev.filter(s => s !== shape) : [...prev, shape]
    );
  };

  const toggleType = (type: string) => {
    setSelectedTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedShapes([]);
    setSelectedTypes([]);
    setSearchQuery('');
    setSortBy('featured');
  };

  // Helper to count items in cart
  const getItemQuantityInCart = (id: string) => {
    const item = cartItems.find(item => item.product.id === id);
    return item ? item.quantity : 0;
  };

  const isMobile = window.innerWidth <= 768;

  return (
    <div style={{ padding: isMobile ? '6.5rem 1rem 3rem 1rem' : '9.5rem 2rem 4rem 2rem', color: 'var(--color-white)', minHeight: '80vh' }}>
      
      {/* Back Button Container */}
      {onBack && (
        <div style={{ maxWidth: '1200px', margin: '0 auto 1.5rem auto', display: 'flex', justifyContent: 'flex-start' }}>
          <button
            onClick={onBack}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'none',
              border: 'none',
              color: 'var(--color-gold)',
              fontFamily: 'var(--font-title)',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'transform 0.2s ease, color 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateX(-4px)';
              e.currentTarget.style.color = 'var(--color-white)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateX(0)';
              e.currentTarget.style.color = 'var(--color-gold)';
            }}
          >
            ← Back to Studio
          </button>
        </div>
      )}

      {/* Search and Navigation Header */}
      <div style={{ maxWidth: '1200px', margin: '0 auto 3rem auto', textAlign: 'center' }}>
        <h1 style={{ 
          fontSize: isMobile ? '2.25rem' : '3.5rem', 
          fontFamily: 'var(--font-title)', 
          fontWeight: 300, 
          letterSpacing: '0.05em',
          marginBottom: '1rem',
          textTransform: 'uppercase'
        }}>
          Signature Collections
        </h1>
        <p style={{ color: 'var(--color-grey)', fontSize: '1rem', maxWidth: '600px', margin: '0 auto 2.5rem auto', lineHeight: 1.6 }}>
          Hand-curated, premium eyewear designed with precision. Order online or book a studio consultation for personalized sizing and prescription lens fitting.
        </p>

        {/* Category Navigation Bar */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '0.75rem',
          flexWrap: 'wrap',
          marginBottom: '2rem',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          paddingBottom: '1.5rem'
        }}>
          {(['all', 'luxury', 'everyday', 'sunglasses', 'lenses'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                window.scrollTo({ top: 120, behavior: 'smooth' });
              }}
              style={{
                padding: '0.65rem 1.5rem',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: activeTab === tab ? 'var(--color-gold)' : 'transparent',
                color: activeTab === tab ? '#050505' : 'var(--color-grey)',
                fontSize: '0.8rem',
                fontWeight: activeTab === tab ? 600 : 500,
                cursor: 'pointer',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== tab) e.currentTarget.style.color = 'var(--color-white)';
              }}
              onMouseLeave={(e) => {
                if (activeTab !== tab) e.currentTarget.style.color = 'var(--color-grey)';
              }}
            >
              {tab === 'all' ? 'All Collections' : tab === 'lenses' ? 'Contact Lenses' : tab + ' Eyewear'}
            </button>
          ))}
        </div>

        {/* Toolbar: Search, Filters button, Sort dropdown */}
        <div style={{ 
          display: 'flex', 
          flexDirection: isMobile ? 'column' : 'row', 
          gap: '1rem', 
          alignItems: 'center', 
          justifyContent: 'space-between'
        }}>
          {/* Search bar */}
          <div style={{ position: 'relative', width: isMobile ? '100%' : '350px' }}>
            <Search size={16} color="rgba(255,255,255,0.3)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search frames, lenses, brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                backgroundColor: 'rgba(5, 5, 5, 0.4)',
                border: '1px solid var(--border-white)',
                borderRadius: '10px',
                padding: '0.8rem 1rem 0.8rem 2.75rem',
                color: 'var(--color-white)',
                fontSize: '0.9rem',
                outline: 'none',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--color-gold)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-white)'}
            />
          </div>

          {/* Filters & Sorting Control */}
          <div style={{ display: 'flex', gap: '0.75rem', width: isMobile ? '100%' : 'auto', justifyContent: 'flex-end' }}>
            <button
              onClick={() => setShowFilters(!showFilters)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.8rem 1.25rem',
                borderRadius: '10px',
                border: '1px solid var(--border-white)',
                backgroundColor: showFilters ? 'rgba(242, 195, 25, 0.08)' : 'rgba(5, 5, 5, 0.2)',
                color: showFilters ? 'var(--color-gold)' : 'var(--color-white)',
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <SlidersHorizontal size={14} />
              {showFilters ? 'Hide Filters' : 'Filters'}
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              style={{
                padding: '0.8rem 1.5rem',
                borderRadius: '10px',
                border: '1px solid var(--border-white)',
                backgroundColor: 'rgba(5, 5, 5, 0.2)',
                color: 'var(--color-white)',
                fontSize: '0.85rem',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="featured">Featured Styles</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem' }}>
        
        {/* Sidebar Filters */}
        {showFilters && (
          <div style={{ gridColumn: isMobile ? 'span 12' : 'span 3', borderRight: isMobile ? 'none' : '1px solid rgba(255,255,255,0.06)', paddingRight: isMobile ? 0 : '1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--color-gold)', letterSpacing: '0.08em', fontWeight: 600 }}>
                Filters
              </span>
              <button 
                onClick={clearAllFilters}
                style={{ background: 'none', border: 'none', color: 'var(--color-grey)', fontSize: '0.75rem', cursor: 'pointer', textDecoration: 'underline' }}
              >
                Clear All
              </button>
            </div>

            {/* Brand Filter */}
            <div>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--color-white)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem', fontWeight: 600 }}>
                Brand
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {brands.map(brand => {
                  const isChecked = selectedBrands.includes(brand);
                  return (
                    <label key={brand} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: isChecked ? 'var(--color-white)' : 'var(--color-grey)', cursor: 'pointer' }}>
                      <input type="checkbox" checked={isChecked} onChange={() => toggleBrand(brand)} style={{ accentColor: 'var(--color-gold)', cursor: 'pointer' }} />
                      {brand}
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Shape Filter */}
            {activeTab !== 'lenses' && (
              <div>
                <h4 style={{ fontSize: '0.85rem', color: 'var(--color-white)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem', fontWeight: 600 }}>
                  Frame Shape
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {shapes.map(shape => {
                    const isChecked = selectedShapes.includes(shape);
                    return (
                      <label key={shape} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: isChecked ? 'var(--color-white)' : 'var(--color-grey)', cursor: 'pointer' }}>
                        <input type="checkbox" checked={isChecked} onChange={() => toggleShape(shape)} style={{ accentColor: 'var(--color-gold)', cursor: 'pointer' }} />
                        {shape}
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Frame Type Filter */}
            <div>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--color-white)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem', fontWeight: 600 }}>
                Frame Type
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {types.map(type => {
                  const isChecked = selectedTypes.includes(type);
                  return (
                    <label key={type} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: isChecked ? 'var(--color-white)' : 'var(--color-grey)', cursor: 'pointer' }}>
                      <input type="checkbox" checked={isChecked} onChange={() => toggleType(type)} style={{ accentColor: 'var(--color-gold)', cursor: 'pointer' }} />
                      {type}
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Product Grid Area */}
        <div style={{ gridColumn: showFilters ? (isMobile ? 'span 12' : 'span 9') : 'span 12' }}>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: isMobile ? 'repeat(1, 1fr)' : showFilters ? 'repeat(3, 1fr)' : 'repeat(4, 1fr)', 
            gap: '1.5rem' 
          }}>
            {filteredProducts.map((product) => {
              const qtyInCart = getItemQuantityInCart(product.id);
              
              return (
                <div
                  key={product.id}
                  className="glass-panel"
                  style={{
                    borderRadius: '16px',
                    backgroundColor: 'rgba(5, 5, 5, 0.3)',
                    border: '1px solid var(--border-white)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.3s ease',
                    position: 'relative'
                  }}
                >
                  {/* Badge */}
                  {product.category === 'luxury' && (
                    <span style={{
                      position: 'absolute',
                      top: '1rem',
                      left: '1rem',
                      backgroundColor: 'var(--color-gold)',
                      color: '#050505',
                      fontSize: '0.6rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      zIndex: 3
                    }}>
                      Luxury
                    </span>
                  )}

                  {/* Thumbnail / Product image display */}
                  <div style={{
                    width: '100%',
                    height: '200px',
                    backgroundColor: '#121212',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1.5rem',
                    overflow: 'hidden',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                    position: 'relative'
                  }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        width: '85%',
                        height: '85%',
                        objectFit: 'contain',
                        transition: 'transform 0.4s ease',
                      }}
                      className="product-image-hover"
                    />
                  </div>

                  {/* Details */}
                  <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 600, letterSpacing: '0.1em' }}>
                        {product.brand}
                      </span>
                      
                      <h3 style={{ fontSize: '1rem', color: 'var(--color-white)', fontWeight: 500, margin: '0.2rem 0 0.5rem 0', minHeight: '2.4rem', lineHeight: 1.3 }}>
                        {product.name}
                      </h3>

                      <p style={{ fontSize: '0.75rem', color: 'var(--color-grey)', opacity: 0.7, lineHeight: 1.5, margin: 0 }}>
                        {product.shape} • {product.type}
                      </p>

                      <p style={{ fontSize: '0.75rem', color: 'var(--color-muted)', lineHeight: 1.5, marginTop: '0.75rem', minHeight: '2.5rem' }}>
                        {product.description}
                      </p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '1rem' }}>
                      <span style={{ fontSize: '1.15rem', color: 'var(--color-white)', fontWeight: 600 }}>
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>

                      <button
                        onClick={() => onAddToCart(product)}
                        style={{
                          backgroundColor: qtyInCart > 0 ? 'rgba(242, 195, 25, 0.12)' : 'var(--color-gold)',
                          color: qtyInCart > 0 ? 'var(--color-gold)' : '#050505',
                          border: qtyInCart > 0 ? '1px solid var(--color-gold)' : 'none',
                          borderRadius: '8px',
                          padding: '0.5rem 0.85rem',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        {qtyInCart > 0 ? (
                          <>
                            <Check size={12} strokeWidth={3} />
                            In Bag ({qtyInCart})
                          </>
                        ) : (
                          <>
                            <ShoppingBag size={12} />
                            Add to Bag
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--color-muted)' }}>
              <RefreshCw size={36} strokeWidth={1} style={{ opacity: 0.3, marginBottom: '1rem', animation: 'spin 10s linear infinite' }} />
              <h3 style={{ fontSize: '1.1rem', color: 'var(--color-white)', fontFamily: 'var(--font-title)', fontWeight: 300, marginBottom: '0.5rem' }}>
                NO PRODUCTS FOUND
              </h3>
              <p style={{ fontSize: '0.85rem' }}>
                We couldn't find any products matching your current filters. Try refining your selections or search term.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
