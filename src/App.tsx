// Force Vercel rebuild for dark theme restoration
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import { MapPin, Phone, Mail, Clock, Menu, X, Eye, Target, Compass, Sparkles, Shield, Award, ShoppingBag } from 'lucide-react';

// Components
import { SignatureIntro } from './components/SignatureIntro';

import { ProductCatalog } from './components/ProductCatalog';
import { CartDrawer } from './components/CartDrawer';
import type { CartItem } from './components/CartDrawer';

// Assets
import logoIcon from './assets/logo_icon.png';
import logoText from './assets/logo_text.png';
import luxuryFrames from './assets/category_eyeglasses.png';
import designerSunglasses from './assets/category_sunglasses.png';
import contactLenses from './assets/category_lenses.png';
import brandShowcaseBg from './assets/brand_showcase_bg.png';
import heroPortrait from './assets/hero_portrait.jpg';
import heroLandscape from './assets/hero_landscape.jpg';
import spotlightCartier from './assets/spotlight_cartier.png';
import spotlightOliver from './assets/spotlight_oliver.png';
import spotlightPrada from './assets/spotlight_prada.png';
import spotlightAviator from './assets/spotlight_aviator.png';
import spotlightCateye from './assets/spotlight_cateye.png';
import spotlightRoundmetal from './assets/spotlight_roundmetal.png';
import spotlightCrystal from './assets/spotlight_crystal.png';
import spotlightVintagecat from './assets/spotlight_vintagecat.png';

// Count-up Stat Helper Component
const StatCounter: React.FC<{ value: number; suffix: string; label: string; isMobile?: boolean }> = ({ value, suffix, label, isMobile }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasTriggered) {
          setHasTriggered(true);
          let start = 0;
          const end = value;
          
          const timer = setInterval(() => {
            start += Math.ceil(end / 40); // increment steps
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, 30);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [value, hasTriggered]);

  return (
    <div ref={elementRef} style={{ textAlign: 'center', padding: isMobile ? '0.2rem' : 'clamp(0.4rem, 2vw, 1rem)' }}>
      <h3
        style={{
          fontFamily: 'var(--font-title)',
          fontSize: isMobile ? '1.65rem' : 'clamp(2rem, 8vw, 3.5rem)',
          fontWeight: 800,
          color: 'var(--color-gold)',
          marginBottom: '0.25rem',
        }}
      >
        {count.toLocaleString('en-IN')}{suffix}
      </h3>
      <p style={{ color: 'var(--color-grey)', textTransform: 'uppercase', fontSize: isMobile ? '0.52rem' : 'clamp(0.6rem, 2.5vw, 0.75rem)', letterSpacing: '0.15em', opacity: 0.8 }}>
        {label}
      </p>
    </div>
  );
};

// 3D Tilting Card Wrapper (Calculates angle on mouse move)
const TiltCard: React.FC<{ children: React.ReactNode; className?: string; style?: React.CSSProperties }> = ({ children, className, style }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalized coordinates from -0.5 to 0.5
    const x = (e.clientX - rect.left) / width - 0.5;
    const y = (e.clientY - rect.top) / height - 0.5;
    
    // Max tilt is 8 degrees
    setTilt({
      x: x * 12,
      y: y * -12,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        ...style,
        transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: style?.transition || 'transform 0.15s ease-out, border-color 0.3s ease, border-radius 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease',
      }}
    >
      {children}
    </div>
  );
};

// Main Experience Grid Section Component (Premium 6-Box Layout)
const ExperienceGridSection: React.FC = () => {
  const steps = [
    {
      step: "01",
      title: "Comprehensive Eye Analysis",
      desc: "Advanced diagnostics for a precise understanding of your vision.",
      icon: Eye,
    },
    {
      step: "02",
      title: "Prescription Precision",
      desc: "Expert verification to ensure exceptional clarity and comfort.",
      icon: Target,
    },
    {
      step: "03",
      title: "Style Consultation",
      desc: "Frames selected around your face shape, lifestyle, and personality.",
      icon: Compass,
    },
    {
      step: "04",
      title: "Curated Selection",
      desc: "Explore premium eyewear from globally trusted brands.",
      icon: Sparkles,
    },
    {
      step: "05",
      title: "Lens Personalization",
      desc: "Advanced lens solutions tailored to your daily needs.",
      icon: Shield,
    },
    {
      step: "06",
      title: "Perfect Fit & Delivery",
      desc: "Professionally fitted eyewear ready for everyday confidence.",
      icon: Award,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as any,
      },
    },
  };

  return (
    <section className="journey-section" id="experience">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <div
            style={{
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
              fontSize: '0.85rem',
              letterSpacing: '0.25rem',
              marginBottom: '1rem',
              fontWeight: 500
            }}
          >
            The Journey
          </div>
          <h2
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
              fontFamily: 'var(--font-title)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              marginBottom: '1.25rem',
              lineHeight: 1.1
            }}
          >
            THE OPTIC NEST EXPERIENCE
          </h2>
          <p
            style={{
              color: 'var(--color-muted)',
              fontSize: 'clamp(0.95rem, 1.2vw, 1.15rem)',
              maxWidth: '650px',
              margin: '0 auto',
              lineHeight: 1.6
            }}
          >
            A seamless journey from precise vision care to perfectly curated eyewear.
          </p>
        </div>

        <motion.div
          className="journey-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {steps.map((stepData) => {
            const Icon = stepData.icon;
            return (
              <motion.div
                key={stepData.step}
                variants={itemVariants}
                style={{ height: '100%' }}
              >
                <TiltCard className="journey-box" style={{ height: '100%' }}>
                  <div className="journey-box-header">
                    <span className="journey-box-num">{stepData.step}</span>
                    <div className="journey-box-icon">
                      <Icon size={20} color="var(--color-gold)" style={{ opacity: 0.9 }} />
                    </div>
                  </div>
                  <h3 className="journey-box-title">{stepData.title}</h3>
                  <p className="journey-box-desc">{stepData.desc}</p>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

interface BrandBubble {
  name: string;
  size: number;
  top: string;
  left: string;
  floatY: number;
  duration: number;
  fontFamily: string;
  letterSpacing?: string;
  fontWeight?: string;
  fontStyle?: string;
  domain?: string;
  logoUrl?: string;
}

const brandBubbles: BrandBubble[] = [
  {
    name: "Ray-Ban",
    size: 120,
    top: "12%",
    left: "8%",
    floatY: 10,
    duration: 5,
    fontFamily: "'Georgia', serif",
    fontStyle: "italic",
    fontWeight: "bold",
    domain: "ray-ban.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Ray-Ban_logo.svg"
  },
  {
    name: "Vogue",
    size: 125,
    top: "46%",
    left: "2%",
    floatY: 8,
    duration: 6,
    fontFamily: "'Playfair Display', serif",
    fontStyle: "italic",
    fontWeight: "900",
    domain: "vogue-eyewear.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ea/VOGUE_LOGO.svg"
  },
  {
    name: "Oakley",
    size: 110,
    top: "22%",
    left: "26%",
    floatY: 11,
    duration: 4.5,
    fontFamily: "var(--font-title)",
    fontStyle: "italic",
    fontWeight: "900",
    domain: "oakley.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Oakley_logo.svg"
  },
  {
    name: "PRADA",
    size: 135,
    top: "54%",
    left: "16%",
    floatY: 13,
    duration: 7,
    fontFamily: "'Times New Roman', serif",
    fontWeight: "600",
    letterSpacing: "0.25em",
    domain: "prada.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Prada-Logo.svg"
  },
  {
    name: "BURBERRY",
    size: 125,
    top: "10%",
    left: "46%",
    floatY: 9,
    duration: 5.5,
    fontFamily: "var(--font-sans)",
    fontWeight: "bold",
    letterSpacing: "0.15em",
    domain: "burberry.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/97/Burberry_wordmark.svg"
  },
  {
    name: "Armani",
    size: 130,
    top: "44%",
    left: "34%",
    floatY: 12,
    duration: 6.5,
    fontFamily: "'Times New Roman', serif",
    fontWeight: "300",
    letterSpacing: "0.18em",
    domain: "armani.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Logo_Emporio_Armani.svg"
  },
  {
    name: "MK",
    size: 135,
    top: "58%",
    left: "52%",
    floatY: 10,
    duration: 5.2,
    fontFamily: "var(--font-sans)",
    fontWeight: "800",
    letterSpacing: "0.08em",
    domain: "michaelkors.com"
  },
  {
    name: "GUCCI",
    size: 145,
    top: "24%",
    left: "66%",
    floatY: 14,
    duration: 8,
    fontFamily: "'Times New Roman', serif",
    fontWeight: "500",
    letterSpacing: "0.3em",
    domain: "gucci.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/79/Gucci_Logo.svg"
  },
  {
    name: "Montblanc",
    size: 110,
    top: "60%",
    left: "74%",
    floatY: 9,
    duration: 5.8,
    fontFamily: "var(--font-sans)",
    fontWeight: "300",
    letterSpacing: "0.08em",
    domain: "montblanc.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/97/Montblanc_logo.svg"
  },
  {
    name: "CARRERA",
    size: 105,
    top: "42%",
    left: "86%",
    floatY: 8,
    duration: 4.8,
    fontFamily: "var(--font-title)",
    fontStyle: "italic",
    fontWeight: "800",
    domain: "carreraworld.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d1/Logo_carrera.svg"
  },
  {
    name: "IDEE",
    size: 120,
    top: "12%",
    left: "88%",
    floatY: 7,
    duration: 6.2,
    fontFamily: "var(--font-sans)",
    fontWeight: "700",
    letterSpacing: "0.05em",
    domain: "idee-eyewear.com"
  },
  {
    name: "IRUS",
    size: 125,
    top: "5%",
    left: "30%",
    floatY: 8,
    duration: 7.5,
    fontFamily: "var(--font-title)",
    fontWeight: "600",
    letterSpacing: "0.1em",
    domain: "iruseyewear.com"
  },
  {
    name: "ZEISS",
    size: 135,
    top: "72%",
    left: "6%",
    floatY: 9,
    duration: 5.4,
    fontFamily: "var(--font-sans)",
    fontWeight: "800",
    letterSpacing: "0.12em",
    domain: "zeiss.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/75/Carl_Zeiss_logo.svg"
  },
  {
    name: "Essilor",
    size: 130,
    top: "78%",
    left: "28%",
    floatY: 8,
    duration: 6.8,
    fontFamily: "var(--font-title)",
    fontWeight: "500",
    domain: "essilor.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Essilor_logo.svg"
  },
  {
    name: "Hoya",
    size: 120,
    top: "28%",
    left: "18%",
    floatY: 7,
    duration: 4.2,
    fontFamily: "var(--font-sans)",
    fontWeight: "600",
    domain: "hoyavision.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/3/30/Hoya_Corporation_logo.svg"
  },
  {
    name: "Bausch + Lomb",
    size: 115,
    top: "75%",
    left: "44%",
    floatY: 10,
    duration: 5.9,
    fontFamily: "var(--font-sans)",
    fontWeight: "700",
    domain: "bausch.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Bausch_Lomb_logo.svg"
  },
  {
    name: "ACUVUE",
    size: 120,
    top: "20%",
    left: "56%",
    floatY: 9,
    duration: 6.0,
    fontFamily: "var(--font-title)",
    fontWeight: "800",
    letterSpacing: "0.08em",
    domain: "acuvue.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/5/52/Acuvue_Logo.svg"
  },
  {
    name: "Alcon",
    size: 125,
    top: "78%",
    left: "62%",
    floatY: 7,
    duration: 5.1,
    fontFamily: "var(--font-sans)",
    fontWeight: "500",
    domain: "alcon.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/71/Alcon_logo.svg"
  },
  {
    name: "Cooper Vision",
    size: 125,
    top: "76%",
    left: "82%",
    floatY: 11,
    duration: 6.6,
    fontFamily: "var(--font-sans)",
    fontWeight: "400",
    domain: "coopervision.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/07/CooperVision_logo.svg"
  },
  {
    name: "TOMMY HILFIGER",
    size: 130,
    top: "5%",
    left: "78%",
    floatY: 12,
    duration: 7.2,
    fontFamily: "var(--font-sans)",
    fontWeight: "700",
    letterSpacing: "0.08em",
    domain: "tommy.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/29/Tommy_Hilfiger_logo.svg"
  },
  {
    name: "POLICE",
    size: 105,
    top: "36%",
    left: "76%",
    floatY: 8,
    duration: 4.9,
    fontFamily: "var(--font-title)",
    fontWeight: "900",
    letterSpacing: "0.05em",
    domain: "policelifestyle.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/6/69/Police_logo.svg"
  },
  {
    name: "FCUK",
    size: 95,
    top: "28%",
    left: "92%",
    floatY: 6,
    duration: 5.3,
    fontFamily: "var(--font-sans)",
    fontWeight: "900",
    letterSpacing: "0.05em",
    domain: "frenchconnection.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/d/de/French_Connection_%28company%29_logo.svg"
  },
  {
    name: "Maui Jim",
    size: 115,
    top: "35%",
    left: "48%",
    floatY: 10,
    duration: 6.1,
    fontFamily: "'Georgia', serif",
    fontStyle: "italic",
    fontWeight: "bold",
    domain: "mauijim.com",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Maui_Jim_logo.svg"
  }
]

// Helper Component for rendering individual brand bubble with fallback
const BrandBubbleComponent: React.FC<{
  brand: BrandBubble;
  isMobile: boolean;
}> = ({ brand, isMobile }) => {
  // Uniform size: 85px on desktop, 52px on mobile
  const bubbleSize = isMobile ? 52 : 85;

  const name = brand.name;
  const words = name.split(' ');
  const longestWordLength = Math.max(...words.map(w => w.length));
  const numLines = words.length;
  const hasSpaces = words.length > 1;

  let fontSize = 14;
  if (isMobile) {
    // Mobile bubble is 52px. Max usable width/height in circle is ~46px
    const maxFontSizeFromWidth = 46 / (longestWordLength * 0.62);
    const maxFontSizeFromHeight = 46 / (numLines * 1.25);
    fontSize = Math.min(maxFontSizeFromWidth, maxFontSizeFromHeight);
    fontSize = Math.min(fontSize, 12); // cap max size for visual balance
    fontSize = Math.max(fontSize, 8.5); // lower bound for legibility
  } else {
    // Desktop bubble is 85px. Max usable width/height in circle is ~76px
    const maxFontSizeFromWidth = 76 / (longestWordLength * 0.62);
    const maxFontSizeFromHeight = 76 / (numLines * 1.25);
    fontSize = Math.min(maxFontSizeFromWidth, maxFontSizeFromHeight);
    fontSize = Math.min(fontSize, 17.5);
    fontSize = Math.max(fontSize, 11);
  }

  // Adjust padding for perfect fit
  const paddingVal = isMobile ? '2px 4px' : '4px 8px';

  return (
    <div
      className="brand-bubble"
      style={{
        width: `${bubbleSize}px`,
        height: `${bubbleSize}px`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <span
        style={{
          fontFamily: brand.fontFamily,
          fontStyle: brand.fontStyle || 'normal',
          fontWeight: brand.fontWeight || 'bold',
          letterSpacing: brand.letterSpacing || 'normal',
          fontSize: `${fontSize}px`,
          color: '#121212',
          textAlign: 'center',
          padding: paddingVal,
          lineHeight: 1.15,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          whiteSpace: hasSpaces ? 'normal' : 'nowrap',
          wordBreak: 'normal',
          transition: 'color 0.3s ease'
        }}
        className="brand-bubble-text"
      >
        {brand.name}
      </span>
    </div>
  );
};

const BookingPageView: React.FC<{ onBack?: () => void }> = ({ onBack }) => {
  const handleLocateStore = () => {
    if (onBack) onBack();
    setTimeout(() => {
      const el = document.getElementById('showrooms');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 250);
  };

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', overflow: 'hidden' }}>
      {/* Background radial glow */}
      <div
        style={{
          position: 'absolute',
          top: '0',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(100vw, 800px)',
          height: '400px',
          background: 'radial-gradient(circle, rgba(242,195,25,0.06) 0%, transparent 80%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 10, paddingTop: '145px', paddingBottom: '8rem' }}>
        {/* Back Button Container */}
        {onBack && (
          <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '2rem' }}>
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

        {/* Still Building Message Card */}
        <div 
          className="glass-panel" 
          style={{
            maxWidth: '650px',
            margin: '0 auto',
            padding: '3rem 2rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.75rem',
            borderRadius: '24px',
            border: '1px solid var(--border-white)',
            boxShadow: '0 30px 60px rgba(0, 0, 0, 0.4)',
            backgroundColor: '#050505',
          }}
        >
          <div 
            style={{ 
              width: '64px', 
              height: '64px', 
              borderRadius: '50%', 
              backgroundColor: 'rgba(242, 195, 25, 0.08)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              border: '1px solid rgba(242, 195, 25, 0.2)'
            }}
          >
            <Sparkles size={28} color="var(--color-gold)" />
          </div>

          <div>
            <div
              style={{
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                fontWeight: 600,
                marginBottom: '0.75rem',
              }}
            >
              Experience Coming Soon
            </div>
            <h1 
              style={{ 
                fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', 
                fontFamily: 'var(--font-title)', 
                fontWeight: 300, 
                lineHeight: 1.2, 
                color: 'var(--color-white)',
                margin: '0 0 1rem 0'
              }}
            >
              We're still building this and it will be out soon
            </h1>
            <p 
              style={{ 
                color: 'var(--color-muted)', 
                fontSize: '0.9rem', 
                lineHeight: 1.6, 
                maxWidth: '480px',
                margin: '0 auto' 
              }}
            >
              Our online appointment booking and digital boutique collection are undergoing final integration to deliver a premium, seamless experience.
            </p>
          </div>

          <div 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '1rem', 
              width: '100%', 
              maxWidth: '400px',
              marginTop: '1rem'
            }}
          >
            <button
              onClick={handleLocateStore}
              className="btn-primary"
              style={{ 
                width: '100%', 
                padding: '0.9rem 1.5rem', 
                fontSize: '0.75rem', 
                fontWeight: 600,
                letterSpacing: '0.08em',
                borderRadius: '30px'
              }}
            >
              Locate Nearby Store
            </button>
            <a
              href="https://wa.me/919886009067?text=Hi%20Optic%20Nest,%20I'd%20like%20to%20connect%20with%20a%20store%20representative."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ 
                width: '100%', 
                padding: '0.9rem 1.5rem', 
                fontSize: '0.75rem', 
                fontWeight: 600,
                letterSpacing: '0.08em',
                borderRadius: '30px',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                border: '1px solid var(--color-gold)',
                color: 'var(--color-gold)'
              }}
            >
              Contact on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeReviewModal, setActiveReviewModal] = useState<{name: string; text: string} | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'booking' | 'shop'>('home');
  const [shopCategory, setShopCategory] = useState<'all' | 'luxury' | 'everyday' | 'sunglasses' | 'lenses'>('all');

  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const spotlightProducts = [
    {
      id: 'cartier-c-decor',
      brand: 'Cartier',
      name: 'C Décor Rimless Signature',
      price: '₹85,000',
      image: spotlightCartier,
      category: 'luxury'
    },
    {
      id: 'oliver-peoples-gregory',
      brand: 'Oliver Peoples',
      name: 'Gregory Peck Round',
      price: '₹38,000',
      image: spotlightOliver,
      category: 'luxury'
    },
    {
      id: 'prada-symbole',
      brand: 'Prada',
      name: 'Symbole Geometric',
      price: '₹45,000',
      image: spotlightPrada,
      category: 'sunglasses'
    },
    {
      id: 'aviator-classic',
      brand: 'Ray-Ban',
      name: 'Aviator Classic Silver',
      price: '₹22,000',
      image: spotlightAviator,
      category: 'sunglasses'
    },
    {
      id: 'cateye-luxury',
      brand: 'Gucci',
      name: 'Luxe Cat-Eye Rose Gold',
      price: '₹48,000',
      image: spotlightCateye,
      category: 'sunglasses'
    },
    {
      id: 'roundmetal-gold',
      brand: 'Ray-Ban',
      name: 'Round Metal Prescription',
      price: '₹18,500',
      image: spotlightRoundmetal,
      category: 'luxury'
    },
    {
      id: 'crystal-acetate',
      brand: 'Oakley',
      name: 'Crystal Transparent Square',
      price: '₹16,000',
      image: spotlightCrystal,
      category: 'everyday'
    },
    {
      id: 'vintagecat-tortoise',
      brand: 'Saint Laurent',
      name: 'Vintage Cat-Eye Tortoise',
      price: '₹52,000',
      image: spotlightVintagecat,
      category: 'luxury'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % spotlightProducts.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // E-commerce Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product: any) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  // Custom cursor state
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorHovered, setCursorHovered] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);



  useEffect(() => {
    // Custom cursor updates
    const updateCursor = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateCursor);
    return () => window.removeEventListener('mousemove', updateCursor);
  }, []);

  // Check if intro has already run this session
  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem('optic_nest_intro_completed');
    if (hasSeenIntro) {
      setIntroComplete(true);
    }
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem('optic_nest_intro_completed', 'true');
    setIntroComplete(true);
  };

  const scrollToSection = (id: string) => {
    if (id === 'booking') {
      setCurrentView('booking');
      window.scrollTo(0, 0);
      setMobileMenuOpen(false);
      return;
    }

    if (id === 'shop') {
      setCurrentView('shop');
      window.scrollTo(0, 0);
      setMobileMenuOpen(false);
      return;
    }

    if (currentView !== 'home') {
      setCurrentView('home');
      setMobileMenuOpen(false);
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150); // allow layout swap before scrolling
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      setMobileMenuOpen(false);
    }
  };



  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2 }}>
      {/* Custom Cursor Overlay (Disabled on mobile) */}
      <div
        className="custom-cursor"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          scale: cursorHovered ? 1.5 : 1,
          borderColor: cursorHovered ? 'var(--color-gold)' : 'rgba(255, 255, 255, 0.4)',
          backgroundColor: cursorHovered ? 'rgba(242, 195, 25, 0.1)' : 'transparent',
          display: 'block',
        }}
      />
      <div
        className="custom-cursor-dot"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
        }}
      />

      <AnimatePresence mode="wait">
        {!introComplete ? (
          <SignatureIntro key="intro" onComplete={handleIntroComplete} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0 }}
            style={{ position: 'relative' }}
          >
            {/* Navigation Header */}
            <header
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '80px',
                zIndex: 1000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 4%',
                backdropFilter: 'var(--glass-blur)',
                borderBottom: '1px solid var(--border-white)',
                backgroundColor: 'rgba(5, 5, 5, 0.7)',
              }}
            >
              {isMobile ? (
                <>
                  {/* Left: Mobile Menu Toggle Burger */}
                  <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--color-white)',
                      cursor: 'pointer',
                      display: 'block',
                      padding: '0.5rem',
                      zIndex: 1001,
                    }}
                    className="mobile-menu-toggle"
                  >
                    {mobileMenuOpen ? <X size={24} color="var(--color-white)" /> : <Menu size={24} color="var(--color-white)" />}
                  </button>

                  {/* Center: Centered Logo branding */}
                  <div
                    onClick={() => {
                      setCurrentView('home');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      setMobileMenuOpen(false);
                    }}
                    onMouseEnter={() => setCursorHovered(true)}
                    onMouseLeave={() => setCursorHovered(false)}
                    style={{
                      position: 'absolute',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      display: 'flex',
                      alignItems: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <img src={logoIcon} alt="Optic Nest Icon" style={{ height: '64px', width: 'auto', display: 'block', margin: '-8px -2px' }} />
                    <img src={logoText} alt="Optic Nest Logo Text" style={{ height: '132px', width: 'auto', display: 'block', margin: '-26px 0', marginLeft: '-18px' }} />
                  </div>

                  {/* Right: Shopping Cart Trigger */}
                  <button
                    onClick={() => setIsCartOpen(true)}
                    onMouseEnter={() => setCursorHovered(true)}
                    onMouseLeave={() => setCursorHovered(false)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--color-white)',
                      cursor: 'pointer',
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.5rem',
                      zIndex: 1001,
                    }}
                    className="cart-trigger-btn"
                  >
                    <ShoppingBag size={20} color="var(--color-white)" />
                    {cart.length > 0 && (
                      <span style={{
                        position: 'absolute',
                        top: '-1px',
                        right: '-1px',
                        backgroundColor: 'var(--color-gold)',
                        color: '#050505',
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.5)',
                      }}>
                        {cart.reduce((acc, item) => acc + item.quantity, 0)}
                      </span>
                    )}
                  </button>
                </>
              ) : (
                <>
                  {/* Left: Logo branding */}
                  <div
                    onClick={() => {
                      setCurrentView('home');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onMouseEnter={() => setCursorHovered(true)}
                    onMouseLeave={() => setCursorHovered(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <img src={logoIcon} alt="Optic Nest Icon" style={{ height: '96px', width: 'auto', display: 'block', margin: '-10px -5px -10px 0' }} />
                    <img src={logoText} alt="Optic Nest Logo Text" style={{ height: '200px', width: 'auto', display: 'block', margin: '-42px 0', marginLeft: '-28px' }} />
                  </div>

                  {/* Center: Navigation Links */}
                  <nav
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '2.5rem',
                    }}
                    className="desktop-nav"
                  >
                    {['Experience', 'Collections', 'Showrooms', 'Shop'].map((item) => {
                      return (
                        <button
                          key={item}
                          onClick={() => scrollToSection(item.toLowerCase())}
                          onMouseEnter={() => setCursorHovered(true)}
                          onMouseLeave={() => setCursorHovered(false)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'rgba(255,255,255,0.8)',
                            fontFamily: 'var(--font-title)',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            transition: 'color 0.3s ease',
                          }}
                          className="nav-link"
                        >
                          {item}
                        </button>
                      );
                    })}
                  </nav>

                  {/* Right: Action Buttons */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <button
                      onClick={() => setIsCartOpen(true)}
                      onMouseEnter={() => setCursorHovered(true)}
                      onMouseLeave={() => setCursorHovered(false)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-white)',
                        cursor: 'pointer',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0.5rem',
                      }}
                      className="cart-trigger-btn"
                    >
                      <ShoppingBag size={20} color="var(--color-white)" />
                      {cart.length > 0 && (
                        <span style={{
                          position: 'absolute',
                          top: '-1px',
                          right: '-1px',
                          backgroundColor: 'var(--color-gold)',
                          color: '#050505',
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          width: '16px',
                          height: '16px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 2px 5px rgba(0,0,0,0.5)',
                        }}>
                          {cart.reduce((acc, item) => acc + item.quantity, 0)}
                        </span>
                      )}
                    </button>

                    <button
                      onClick={() => scrollToSection('booking')}
                      onMouseEnter={() => setCursorHovered(true)}
                      onMouseLeave={() => setCursorHovered(false)}
                      className="btn-primary"
                      style={{ padding: '0.65rem 1.75rem', fontSize: '0.7rem' }}
                    >
                      BOOK EYE TEST
                    </button>
                  </div>
                </>
              )}
            </header>

            {/* Mobile Navigation Drawer */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  style={{
                    position: 'fixed',
                    top: '80px',
                    left: 0,
                    width: '100vw',
                    height: 'calc(100vh - 80px)',
                    backgroundColor: '#050505',
                    borderTop: '1px solid var(--border-white)',
                    zIndex: 999,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '2.5rem',
                    padding: '2rem',
                  }}
                >
                  {['Experience', 'Collections', 'Showrooms', 'Shop'].map((item) => (
                    <button
                      key={item}
                      onClick={() => {
                        scrollToSection(item.toLowerCase());
                        setMobileMenuOpen(false);
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: (item === 'Shop' && currentView === 'shop') ? 'var(--color-gold)' : 'var(--color-white)',
                        fontFamily: 'var(--font-title)',
                        fontSize: '1.5rem',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                      }}
                    >
                      {item}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      scrollToSection('booking');
                      setMobileMenuOpen(false);
                    }}
                    className="btn-primary"
                    style={{ width: '80%', padding: '1.1rem' }}
                  >
                    BOOK EYE TEST
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* MAIN SECTIONS */}
            {currentView === 'home' ? (
              <>

            <section
              style={{
                height: isMobile ? 'calc(100vh - 80px)' : '100vh',
                marginTop: isMobile ? '80px' : '0',
                width: '100%',
                display: 'flex',
                alignItems: isMobile ? 'flex-start' : 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                backgroundColor: 'var(--bg-primary)',
                backgroundImage: `url(${isMobile ? heroPortrait : heroLandscape})`,
                backgroundSize: 'cover',
                backgroundPosition: isMobile ? 'center center' : 'right center',
                backgroundRepeat: 'no-repeat',
                paddingTop: isMobile ? '2.5rem' : '0',
              }}
            >
              {/* Dark overlay to ensure crisp readability */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: isMobile
                    ? 'linear-gradient(180deg, rgba(5,5,5,0.78) 0%, rgba(5,5,5,0.65) 45%, rgba(5,5,5,0.3) 75%, rgba(5,5,5,0.12) 100%)'
                    : 'linear-gradient(90deg, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.92) 35%, rgba(5,5,5,0.84) 52%, rgba(5,5,5,0.48) 72%, rgba(5,5,5,0.1) 100%)',
                  pointerEvents: 'none',
                  zIndex: 1,
                }}
              />

              {/* Mobile-only text background blur mask */}
              {isMobile && (
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '44%',
                    background: 'linear-gradient(180deg, rgba(5, 5, 5, 0.45) 0%, rgba(5, 5, 5, 0.2) 70%, transparent 100%)',
                    backdropFilter: 'blur(6px)',
                    WebkitBackdropFilter: 'blur(6px)',
                    pointerEvents: 'none',
                    zIndex: 2,
                    maskImage: 'linear-gradient(to bottom, black 30%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 30%, transparent 100%)',
                  }}
                />
              )}

              <div className="container" style={{ zIndex: 10, width: '100%', position: 'relative' }}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isMobile ? 'center' : 'flex-start',
                    textAlign: isMobile ? 'center' : 'left',
                    maxWidth: isMobile ? '100%' : '580px',
                    padding: isMobile ? '0 1rem' : '0',
                  }}
                >
                  <h1 style={{ margin: 0, marginBottom: isMobile ? '2.4rem' : '2.5rem' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-editorial)',
                        fontWeight: 800,
                        fontStyle: 'normal',
                        letterSpacing: isMobile ? '-0.02em' : '-0.03em',
                        fontSize: isMobile ? '1.35rem' : '1.75rem',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.95)',
                        display: 'block',
                        marginBottom: '0.15rem',
                        textShadow: '0 2px 5px rgba(0,0,0,0.5)',
                      }}
                    >
                      Vision Meets
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-editorial)',
                        fontWeight: 900,
                        fontStyle: 'italic',
                        letterSpacing: isMobile ? '-0.03em' : '-0.04em',
                        fontSize: isMobile ? '2.75rem' : 'clamp(3.0rem, 6.2vw, 4.8rem)',
                        lineHeight: 0.95,
                        textTransform: 'uppercase',
                        color: '#FFFFFF',
                        display: 'block',
                        textShadow: '0 4px 15px rgba(0,0,0,0.6)',
                      }}
                    >
                      PRECISI
                      <svg
                        viewBox="0 0 100 100"
                        style={{
                          width: '0.85em',
                          height: '0.85em',
                          marginLeft: '0.15em',
                          marginRight: '-0.08em',
                          transform: 'skewX(-11deg) translateY(-0.05em)',
                          flexShrink: 0,
                          display: 'inline-block',
                          verticalAlign: 'middle',
                        }}
                      >
                        {/* Outer Ring */}
                        <circle cx="50" cy="50" r="46" stroke="#FFFFFF" strokeWidth="4" fill="none" />
                        
                        {/* Radial Wedges */}
                        <line x1="4" y1="50" x2="96" y2="50" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2" />
                        <line x1="50" y1="4" x2="50" y2="96" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2" />
                        <line x1="10.2" y1="28" x2="89.8" y2="72" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2" />
                        <line x1="28" y1="10.2" x2="72" y2="89.8" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2" />
                        <line x1="72" y1="10.2" x2="28" y2="89.8" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2" />
                        <line x1="89.8" y1="28" x2="10.2" y2="72" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2" />
                        
                        {/* Inner Concentric Rings */}
                        <circle cx="50" cy="50" r="35" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.95" />
                        <circle cx="50" cy="50" r="24" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.95" />
                        
                        {/* Gold Bullseye Zone */}
                        <circle cx="50" cy="50" r="13" stroke="var(--color-gold)" strokeWidth="2.5" fill="none" />
                        <circle cx="50" cy="50" r="5" fill="var(--color-gold)" />
                      </svg>
                      N
                    </span>
                  </h1>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      gap: isMobile ? '0.65rem' : '1.0rem',
                      width: '100%',
                      justifyContent: isMobile ? 'center' : 'flex-start',
                    }}
                  >
                    <button
                      onClick={() => scrollToSection('showrooms')}
                      onMouseEnter={() => setCursorHovered(true)}
                      onMouseLeave={() => setCursorHovered(false)}
                      style={{
                        backgroundColor: 'var(--color-gold)',
                        color: '#0A0A0A',
                        border: 'none',
                        borderRadius: '30px',
                        padding: isMobile ? '0.45rem 0.85rem' : '0.85rem 1.85rem',
                        fontSize: isMobile ? '0.58rem' : '0.78rem',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.45)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                      }}
                      className="hero-btn-primary"
                    >
                      Locate Store
                    </button>
                    <button
                      onClick={() => scrollToSection('collections')}
                      onMouseEnter={() => setCursorHovered(true)}
                      onMouseLeave={() => setCursorHovered(false)}
                      style={{
                        backgroundColor: 'var(--color-gold)',
                        color: '#0A0A0A',
                        border: 'none',
                        borderRadius: '30px',
                        padding: isMobile ? '0.45rem 0.85rem' : '0.85rem 1.85rem',
                        fontSize: isMobile ? '0.58rem' : '0.78rem',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.45)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                      }}
                      className="hero-btn-primary"
                    >
                      Explore Collection
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom scroll-indicator cue */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '30px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  zIndex: 10,
                  display: isMobile ? 'none' : 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.5rem',
                  opacity: 0.5,
                }}
              >
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>SCROLL</div>
                <div
                  style={{
                    width: '1px',
                    height: '40px',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <motion.div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '50%',
                      backgroundColor: 'var(--color-gold)',
                    }}
                    animate={{ top: ['0%', '100%'] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                  />
                </div>
              </div>
            </section>

            {/* SECTION 2.5 — TRUST & AUTHORITY (20+ Years of Experience) */}
            <section
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderTop: '1px solid var(--border-white)',
                borderBottom: '1px solid var(--border-white)',
                padding: isMobile ? '1.15rem 0' : '2.5rem 0',
              }}
            >
              <div className="container">
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
                    gap: isMobile ? '0.65rem 0.5rem' : '2.5rem',
                  }}
                >
                  <StatCounter value={20} suffix="+" label="Years of Expertise" isMobile={isMobile} />
                  <StatCounter value={100000} suffix="+" label="Happy Customers" isMobile={isMobile} />
                  <StatCounter value={25} suffix="+" label="Premium Brands" isMobile={isMobile} />
                  <StatCounter value={70000} suffix="+" label="Eye Tests Conducted" isMobile={isMobile} />
                </div>
              </div>
            </section>

            {/* SECTION 2 — BRAND BUBBLES COLLECTION (Curated Portfolio) */}
            <section
              style={{
                backgroundColor: 'var(--bg-primary)',
                backgroundImage: `linear-gradient(rgba(5, 5, 5, 0.72), rgba(5, 5, 5, 0.72)), url(${brandShowcaseBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backgroundAttachment: isMobile ? 'scroll' : 'fixed',
                padding: isMobile ? '0.9rem 0' : '1.65rem 0',
                position: 'relative',
                overflow: 'hidden',
                borderBottom: '1px solid var(--border-white)',
              }}
            >
              {/* Background ambient lighting orbs */}
              <div 
                style={{
                  position: 'absolute',
                  width: '450px',
                  height: '450px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(242,195,25,0.03) 0%, transparent 70%)',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  pointerEvents: 'none',
                }}
              />

              <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ textAlign: 'center', marginBottom: isMobile ? '0.75rem' : '1.15rem' }}>
                  <h2 
                    style={{ 
                      textTransform: 'uppercase', 
                      fontSize: isMobile ? '1.8rem' : '2.5rem', 
                      letterSpacing: '0.02em',
                      fontWeight: 800,
                      fontFamily: 'var(--font-title)',
                      color: 'var(--color-white)',
                      margin: 0
                    }}
                  >
                    Our Brands
                  </h2>
                </div>

                {/* Brand Marquee Ticker */}
                <div className="brand-marquee-container">
                  <div className="brand-marquee-track">
                    {[...brandBubbles, ...brandBubbles].map((brand, idx) => (
                      <BrandBubbleComponent
                        key={`${brand.name}-${idx}`}
                        brand={brand}
                        isMobile={isMobile}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 4 — CURATED COLLECTIONS */}
            <section
              id="collections"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                padding: isMobile ? '3.5rem 0' : '8rem 0',
                borderTop: '1px solid var(--border-white)',
                borderBottom: '1px solid var(--border-white)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Subtle background glow */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '25%',
                transform: 'translate(-50%, -50%)',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(242,195,25,0.012) 0%, transparent 70%)',
                pointerEvents: 'none',
                zIndex: 1
              }} />

              <div className="container" style={{ position: 'relative', zIndex: 5 }}>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: isMobile ? '1fr' : 'repeat(12, 1fr)', 
                  gap: '4rem',
                  alignItems: 'center'
                }}>
                  
                  {/* LEFT HALF: THE SPOTLIGHT PEDESTAL STAGE */}
                  <div style={{ 
                    gridColumn: isMobile ? 'auto' : 'span 6',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    borderRight: isMobile ? 'none' : '1px solid rgba(255,255,255,0.04)',
                    paddingRight: isMobile ? 0 : '3rem',
                    position: 'relative'
                  }}>
                    <div style={{ textTransform: 'uppercase', color: 'var(--color-gold)', fontSize: '0.75rem', letterSpacing: '0.2em', marginBottom: '0.75rem', fontWeight: 600 }}>
                      Studio Spotlight
                    </div>
                    
                    <h2 style={{
                      fontSize: isMobile ? '1.8rem' : '2.5rem',
                      fontFamily: 'var(--font-title)',
                      color: 'var(--color-white)',
                      fontWeight: 800,
                      letterSpacing: '0.02em',
                      margin: '0 0 0.5rem 0',
                      textTransform: 'uppercase'
                    }}>
                      Featured Masterpieces
                    </h2>

                    {/* Spotlight Pedestal Area */}
                    <div style={{ 
                      position: 'relative', 
                      width: '100%', 
                      height: isMobile ? '230px' : '420px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      margin: isMobile ? '0.5rem 0' : '1.5rem 0',
                      overflow: 'hidden',
                      backgroundColor: 'transparent',
                      borderRadius: '24px',
                      border: 'none',
                    }}>
                      
                      {/* Volumetric Aura Back-glow (Subtle Vertical Strip behind active product) */}
                      <div style={{
                        position: 'absolute',
                        bottom: isMobile ? '26px' : '70px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: isMobile ? '130px' : '240px',
                        height: isMobile ? '140px' : '260px',
                        borderRadius: '50%',
                        background: 'radial-gradient(ellipse at center, rgba(242, 195, 25, 0.32) 0%, rgba(242, 195, 25, 0.08) 60%, transparent 80%)',
                        pointerEvents: 'none',
                        filter: 'blur(35px)',
                        zIndex: 1
                      }} />

                      {/* 3D Gold Pedestal Stage */}
                      <div style={{
                        position: 'absolute',
                        bottom: isMobile ? '26px' : '70px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: isMobile ? '190px' : '320px',
                        height: isMobile ? '22px' : '36px',
                        borderRadius: '50%',
                        background: 'radial-gradient(ellipse at 50% 30%, rgba(242, 195, 25, 0.85) 0%, rgba(242, 195, 25, 0.25) 50%, rgba(10, 10, 10, 0.95) 85%)',
                        border: '1px solid rgba(242, 195, 25, 0.4)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.9), 0 0 25px rgba(242, 195, 25, 0.15)',
                        zIndex: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {/* Explore Capsule Button on the front of the pedestal */}
                        <button
                          onClick={() => {
                            setShopCategory(spotlightProducts[spotlightIndex].category as any);
                            setCurrentView('shop');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          onMouseEnter={() => setCursorHovered(true)}
                          onMouseLeave={() => setCursorHovered(false)}
                          className="pedestal-explore-btn"
                        >
                          EXPLORE
                        </button>
                      </div>

                      {/* Horizontal Depth Carousel Track */}
                      <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {spotlightProducts.map((product, idx) => {
                          const diff = idx - spotlightIndex;
                          const length = spotlightProducts.length;
                          let offset = diff;
                          if (diff > 1) offset = diff - length;
                          if (diff < -1) offset = diff + length;

                          const isActive = offset === 0;
                          const shift = isMobile ? 120 : 290;
                          const xVal = offset * shift;

                          return (
                            <motion.div
                              key={product.id}
                              onClick={() => {
                                if (offset !== 0) {
                                  setSpotlightIndex(idx);
                                }
                              }}
                              animate={{
                                x: xVal,
                                scale: isActive ? 1.15 : 0.62,
                                opacity: isActive ? 1.0 : 0.2,
                                filter: isMobile ? 'none' : (isActive ? 'blur(0px)' : 'blur(3px)'),
                                zIndex: isActive ? 4 : 1,
                                y: isActive ? [0, -6, 0] : 0
                              }}
                              transition={{
                                x: { type: 'spring', stiffness: 350, damping: 28 },
                                scale: { duration: 0.25 },
                                opacity: { duration: 0.25 },
                                filter: { duration: 0.25 },
                                y: isActive ? {
                                  repeat: Infinity,
                                  duration: 3,
                                  ease: 'easeInOut'
                                } : { duration: 0.3 }
                              }}
                              style={{
                                position: 'absolute',
                                width: isMobile ? '210px' : '410px',
                                height: isMobile ? '120px' : '240px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                bottom: isMobile ? '32px' : '85px',
                              }}
                            >
                              <img 
                                src={product.image} 
                                alt={product.name} 
                                style={{ 
                                  maxWidth: '100%', 
                                  maxHeight: '100%', 
                                  objectFit: 'contain',
                                }} 
                              />
                            </motion.div>
                          );
                        })}

                        {/* Left Stage Arrow overlay */}
                        <button
                          onClick={() => setSpotlightIndex((prev) => (prev - 1 + spotlightProducts.length) % spotlightProducts.length)}
                          style={{
                            position: 'absolute',
                            left: '1.25rem',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(5, 5, 5, 0.65)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            color: 'var(--color-grey)',
                            fontSize: '0.8rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            zIndex: 6,
                            transition: 'all 0.2s ease'
                          }}
                          onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-gold)'; e.currentTarget.style.borderColor = 'rgba(242,195,25,0.3)'; }}
                          onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-grey)'; e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)'; }}
                        >
                          ←
                        </button>

                        {/* Right Stage Arrow overlay */}
                        <button
                          onClick={() => setSpotlightIndex((prev) => (prev + 1) % spotlightProducts.length)}
                          style={{
                            position: 'absolute',
                            right: '1.25rem',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(5, 5, 5, 0.65)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            color: 'var(--color-grey)',
                            fontSize: '0.8rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            zIndex: 6,
                            transition: 'all 0.2s ease'
                          }}
                          onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-gold)'; e.currentTarget.style.borderColor = 'rgba(242,195,25,0.3)'; }}
                          onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-grey)'; e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)'; }}
                        >
                          →
                        </button>

                      </div>

                    </div>

                    {/* Pagination indicators dots */}
                    <div style={{ display: 'flex', gap: '0.45rem', marginTop: '1.25rem' }}>
                      {spotlightProducts.map((_, idx) => (
                        <span 
                          key={idx}
                          onClick={() => setSpotlightIndex(idx)}
                          style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            backgroundColor: idx === spotlightIndex ? 'var(--color-gold)' : 'rgba(255,255,255,0.18)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            transform: idx === spotlightIndex ? 'scale(1.2)' : 'scale(1)'
                          }}
                        />
                      ))}
                    </div>

                  </div>

                  {/* RIGHT HALF: 3 CATEGORY BOXES */}
                  <div style={{ 
                    gridColumn: isMobile ? 'auto' : 'span 6',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.25rem',
                  }}>
                    
                    {/* Box 1: Eyeglasses */}
                    <div
                      onClick={() => {
                        setCurrentView('shop');
                        const event = new CustomEvent('set-shop-category', { detail: 'luxury' });
                        window.dispatchEvent(event);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="category-card"
                    >
                      <div style={{ zIndex: 2 }}>
                        <h4 style={{ 
                          fontSize: '1.35rem', 
                          fontFamily: 'var(--font-title)', 
                          color: 'var(--color-white)', 
                          margin: 0, 
                          fontWeight: 400,
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase'
                        }}>
                          Eyeglasses
                        </h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-gold)', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.35rem', fontWeight: 600 }}>
                          View Collection →
                        </span>
                      </div>
                      <img 
                        src={luxuryFrames} 
                        alt="Eyeglasses Collection" 
                        className="category-card-img"
                      />
                    </div>

                    {/* Box 2: Sunglasses */}
                    <div
                      onClick={() => {
                        setCurrentView('shop');
                        const event = new CustomEvent('set-shop-category', { detail: 'sunglasses' });
                        window.dispatchEvent(event);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="category-card"
                    >
                      <div style={{ zIndex: 2 }}>
                        <h4 style={{ 
                          fontSize: '1.35rem', 
                          fontFamily: 'var(--font-title)', 
                          color: 'var(--color-white)', 
                          margin: 0, 
                          fontWeight: 400,
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase'
                        }}>
                          Sunglasses
                        </h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-gold)', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.35rem', fontWeight: 600 }}>
                          View Collection →
                        </span>
                      </div>
                      <img 
                        src={designerSunglasses} 
                        alt="Sunglasses Collection" 
                        className="category-card-img"
                      />
                    </div>

                    {/* Box 3: Contact Lenses */}
                    <div
                      onClick={() => {
                        setCurrentView('shop');
                        const event = new CustomEvent('set-shop-category', { detail: 'lenses' });
                        window.dispatchEvent(event);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="category-card"
                    >
                      <div style={{ zIndex: 2 }}>
                        <h4 style={{ 
                          fontSize: '1.35rem', 
                          fontFamily: 'var(--font-title)', 
                          color: 'var(--color-white)', 
                          margin: 0, 
                          fontWeight: 400,
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase'
                        }}>
                          Contact Lenses
                        </h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-gold)', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.35rem', fontWeight: 600 }}>
                          View Collection →
                        </span>
                      </div>
                      <img 
                        src={contactLenses} 
                        alt="Contact Lenses Collection" 
                        className="category-card-img"
                      />
                    </div>

                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 5 — THE OPTIC NEST EXPERIENCE GRID */}
            <ExperienceGridSection />
            {/* SECTION 8 — CUSTOMER STORIES */}
            <section
              style={{
                backgroundColor: 'var(--bg-secondary)',
                padding: isMobile ? '3.5rem 0' : '8rem 0',
                borderTop: '1px solid var(--border-white)',
                borderBottom: '1px solid var(--border-white)',
                overflow: 'hidden',
              }}
            >
              <div style={{ textAlign: 'center', marginBottom: isMobile ? '2rem' : '4rem' }}>
                <div style={{ textTransform: 'uppercase', color: 'var(--color-gold)', fontSize: '0.8rem', letterSpacing: '0.2em', marginBottom: '0.75rem' }}>
                  Client Appreciations
                </div>
                <h2 style={{ fontSize: '3.0rem', fontFamily: 'var(--font-title)', color: 'var(--color-white)' }}>CUSTOMER STORIES</h2>
              </div>

              {/* Scrolling Marquee Container */}
              <div className="reviews-marquee-container">
                <div className="reviews-marquee-track">
                  {[
                    {
                      name: "Srikant Barik",
                      text: "It was nice experience visiting this store. It has wide range of specs collection and staff is courteous. Thanks for the experience. Good Specs store in HSR layout."
                    },
                    {
                      name: "Divas Karki (Arinolf)",
                      text: "I had a great experience at Optic Nest, HSR Layout. I bought some prescription glasses but decided later that I wanted a different frame. When I asked to change it, they happily helped me out without any problems. The new frame and lenses are perfect. They really care about their customers. Thank you very much !!"
                    },
                    {
                      name: "Shruthi Rai",
                      text: "I visited their store in bore well road. The service was brilliant and they were extremely accommodating. The owner was polite and wonderful. I got my specs in 45 minutes! This is the fastest service till date in Bangalore. They have a lovely collection of frames and are reasonably priced. Infact this store provides the best rates. I was flooded with multiple choices."
                    },
                    {
                      name: "Amber Pathak",
                      text: "Needed glasses last minute on our holiday. Excellent service, personalised delivery done very speedily, even with specific progressive lens. If you're in the Whitefield area, its definitely the best optical choice. Umapathi was lovely to deal with."
                    },
                    {
                      name: "rgs vasan",
                      text: "Perfect place for precise lens and frame. Shri. Praveen will answer all your questions and will recommend a perfect spectacle. Genuine, authentic brand store. Owner is a wonderful person , takes care of your spectacle needs. Good store. To be supported."
                    },
                    {
                      name: "Sandeep Kejriwal",
                      text: "One of the finest eyewear stores I have visited so far. The quality of their work is outstanding; and the courteous, professional demeanor of the owner, Mr. Praveen, truly stands out as well. I would happily recommend this place to anyone seeking quality eye care."
                    },
                    {
                      name: "Tanmay Kapdeo",
                      text: "The staff is great at this shop. Helped me to understand types of lenses available. They have a great variety of frames as well across multiple brands with premium options. What definitely stood out is the service provided."
                    },
                    {
                      name: "Anil Kumar",
                      text: "Optic Nest provides a truly hassle-free experience. They were very professional and polite during the selection process, got the prescription right, and sent the final product via courier perfectly on time. It’s rare to find such reliable service and timely delivery. Definitely my go-to place for eyewear now"
                    }
                  ].concat([
                    {
                      name: "Srikant Barik",
                      text: "It was nice experience visiting this store. It has wide range of specs collection and staff is courteous. Thanks for the experience. Good Specs store in HSR layout."
                    },
                    {
                      name: "Divas Karki (Arinolf)",
                      text: "I had a great experience at Optic Nest, HSR Layout. I bought some prescription glasses but decided later that I wanted a different frame. When I asked to change it, they happily helped me out without any problems. The new frame and lenses are perfect. They really care about their customers. Thank you very much !!"
                    },
                    {
                      name: "Shruthi Rai",
                      text: "I visited their store in bore well road. The service was brilliant and they were extremely accommodating. The owner was polite and wonderful. I got my specs in 45 minutes! This is the fastest service till date in Bangalore. They have a lovely collection of frames and are reasonably priced. Infact this store provides the best rates. I was flooded with multiple choices."
                    },
                    {
                      name: "Amber Pathak",
                      text: "Needed glasses last minute on our holiday. Excellent service, personalised delivery done very speedily, even with specific progressive lens. If you're in the Whitefield area, its definitely the best optical choice. Umapathi was lovely to deal with."
                    },
                    {
                      name: "rgs vasan",
                      text: "Perfect place for precise lens and frame. Shri. Praveen will answer all your questions and will recommend a perfect spectacle. Genuine, authentic brand store. Owner is a wonderful person , takes care of your spectacle needs. Good store. To be supported."
                    },
                    {
                      name: "Sandeep Kejriwal",
                      text: "One of the finest eyewear stores I have visited so far. The quality of their work is outstanding; and the courteous, professional demeanor of the owner, Mr. Praveen, truly stands out as well. I would happily recommend this place to anyone seeking quality eye care."
                    },
                    {
                      name: "Tanmay Kapdeo",
                      text: "The staff is great at this shop. Helped me to understand types of lenses available. They have a great variety of frames as well across multiple brands with premium options. What definitely stood out is the service provided."
                    },
                    {
                      name: "Anil Kumar",
                      text: "Optic Nest provides a truly hassle-free experience. They were very professional and polite during the selection process, got the prescription right, and sent the final product via courier perfectly on time. It’s rare to find such reliable service and timely delivery. Definitely my go-to place for eyewear now"
                    }
                  ]).map((story, i) => {
                    const isLongText = story.text.length > 130;
                    const displayText = isLongText ? `${story.text.slice(0, 125)}...` : story.text;
                    
                    return (
                      <div
                        key={i}
                        className="review-card"
                        style={{ cursor: isLongText ? 'pointer' : 'default' }}
                        onClick={() => isLongText && setActiveReviewModal(story)}
                      >
                        <div>
                          {/* Rating Stars (5 gold stars) */}
                          <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.75rem' }}>
                            {[1, 2, 3, 4, 5].map((star) => (
                              <span key={star} style={{ color: 'var(--color-gold)', fontSize: '0.85rem' }}>★</span>
                            ))}
                          </div>
                          <p
                            style={{
                              fontSize: '0.88rem',
                              lineHeight: 1.5,
                              color: 'var(--color-grey)',
                              opacity: 0.85,
                              fontStyle: 'normal',
                            }}
                          >
                            "{displayText}"
                            {isLongText && (
                              <span
                                style={{
                                  color: 'var(--color-gold)',
                                  fontSize: '0.75rem',
                                  fontWeight: 600,
                                  marginLeft: '0.4rem',
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.05em',
                                }}
                              >
                                Read More
                              </span>
                            )}
                          </p>
                        </div>
                        <div style={{ borderTop: '1px solid var(--border-white)', paddingTop: '0.75rem', marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <h4 style={{ fontSize: '0.9rem', color: 'var(--color-white)', fontWeight: 600 }}>{story.name}</h4>
                          <div
                            style={{
                              fontSize: '0.55rem',
                              letterSpacing: '0.05em',
                              color: 'rgba(255, 255, 255, 0.3)',
                              textTransform: 'uppercase',
                              fontWeight: 500,
                            }}
                          >
                            Verified Review
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* SECTION 10 — LOCATIONS */}
            <section
              id="showrooms"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                padding: isMobile ? '3.5rem 0' : '8rem 0',
                borderTop: '1px solid var(--border-white)',
                borderBottom: '1px solid var(--border-white)',
              }}
            >
              <div className="container">
                <div style={{ textAlign: 'center', marginBottom: isMobile ? '2rem' : '5rem' }}>
                  <div style={{ textTransform: 'uppercase', color: 'var(--color-gold)', fontSize: '0.8rem', letterSpacing: '0.2em', marginBottom: '0.75rem' }}>
                    Locate Us
                  </div>
                  <h2 style={{ fontSize: '3rem', fontFamily: 'var(--font-title)' }}>OUR BENGALURU SHOWROOMS</h2>
                </div>

                <div className="luxury-grid">
                  
                  {/* Store Cards */}
                  <div style={{ gridColumn: isMobile ? 'span 12' : 'span 6', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {[
                      {
                        name: 'Optic Nest - HSR Layout (Essilor Expert Store)',
                        address: '17th Cross, 24th Main Rd, near Sri Basaveshwara Gayatri Temple, HSR Layout, Bengaluru, Karnataka 560102',
                        phone: '+91 99001 45844',
                        hours: '10:00 AM - 9:30 PM (Daily)',
                        mapLink: 'https://maps.app.goo.gl/qFFSQmndwJ6QKty9A?g_st=ic',
                      },
                      {
                        name: 'Optic Nest - Sarjapur Road (Essilor Expert Store)',
                        address: '65/1 C, Sarjapur Main Rd, next to Airtel Store, above V Care Pet, Kaikondrahalli, Bengaluru, Karnataka 560035',
                        phone: '+91 99450 74433',
                        hours: '10:00 AM - 9:30 PM (Daily)',
                        mapLink: 'https://maps.app.goo.gl/8wRZdn3Ey7VcUEJb9?g_st=ic',
                      },
                      {
                        name: 'Optic Nest - Hosa Road (Zeiss Vision Expert)',
                        address: 'Ground Floor, KCR Complex, Survey No.45/10, Parappana Agrahara, Opp. Sashti Café, Hosa Road, Electronic City, Bengaluru, Karnataka 560100',
                        phone: '+91 99804 92795',
                        hours: '10:00 AM - 9:30 PM (Daily)',
                        mapLink: 'https://maps.app.goo.gl/TZkrmjB5TWzqpkPz5?g_st=ic',
                      },
                      {
                        name: 'Optic Nest - Whitefield (Essilor Expert Store)',
                        address: 'Shop no.1, Varthur Main Rd, opp. Sigma Soft Tech Park, Ramagondanahalli, Whitefield, Bengaluru, Karnataka 560066',
                        phone: '+91 98809 99557',
                        hours: '10:00 AM - 9:30 PM (Daily)',
                        mapLink: 'https://maps.app.goo.gl/oqJcLodrV94yrvgC8?g_st=ic',
                      },
                    ].map((store) => (
                      <div
                        key={store.name}
                        className="glass-panel"
                        style={{
                          padding: '2rem',
                          borderRadius: '12px',
                          backgroundColor: 'rgba(5, 5, 5, 0.3)',
                          border: '1px solid var(--border-white)',
                          transition: 'border-color 0.3s ease',
                        }}
                      >
                        <h3 style={{ fontSize: '1.25rem', color: 'var(--color-white)', marginBottom: '1rem' }}>{store.name}</h3>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem', color: 'var(--color-grey)', opacity: 0.8 }}>
                          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                            <MapPin size={16} color="var(--color-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <span>{store.address}</span>
                          </div>
                          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                            <Phone size={16} color="var(--color-gold)" />
                            <span>{store.phone}</span>
                          </div>
                          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                            <Clock size={16} color="var(--color-gold)" />
                            <span>{store.hours}</span>
                          </div>
                        </div>

                        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                          <button
                            onClick={() => scrollToSection('booking')}
                            className="btn-primary"
                            style={{ padding: '0.5rem 1.25rem', fontSize: '0.65rem' }}
                          >
                            BOOK AN APPOINTMENT
                          </button>
                          <a
                            href={store.mapLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary"
                            style={{ padding: '0.5rem 1.25rem', fontSize: '0.65rem', textDecoration: 'none' }}
                          >
                            GET DIRECTIONS
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Dark stylized vector map */}
                  <div style={{ gridColumn: isMobile ? 'span 12' : 'span 6', paddingLeft: isMobile ? 0 : '2rem', marginTop: isMobile ? '2.5rem' : 0 }}>
                    <div
                      className="glass-panel"
                      style={{
                        width: '100%',
                        height: '100%',
                        minHeight: isMobile ? '380px' : '450px',
                        position: 'relative',
                        backgroundColor: '#050505',
                        border: '1px solid var(--border-white)',
                        borderRadius: '24px',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '1rem',
                        boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
                      }}
                    >
                      {/* Grid Line Visuals */}
                      <div
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          opacity: 0.1,
                          backgroundImage: 'linear-gradient(rgba(242,195,25,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(242,195,25,0.2) 1px, transparent 1px)',
                          backgroundSize: '30px 30px',
                          pointerEvents: 'none',
                        }}
                      />

                      {/* Customized SVG Map Vector */}
                      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ zIndex: 2 }}>
                        {/* Outer Ring Road (ORR) - Main circular-like route */}
                        <circle cx="200" cy="220" r="100" stroke="rgba(255,255,255,0.06)" strokeWidth="4" fill="none" />
                        <text x="200" y="112" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="8" fontWeight="bold" letterSpacing="0.05em">OUTER RING ROAD</text>
                        
                        {/* Hosur Road (Southwards) */}
                        <line x1="140" y1="90" x2="140" y2="380" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
                        <text x="75" y="300" fill="rgba(255,255,255,0.25)" fontSize="8" fontWeight="bold" letterSpacing="0.05em">HOSUR ROAD</text>
                        
                        {/* Sarjapur Road (Eastwards) */}
                        <line x1="80" y1="240" x2="370" y2="240" stroke="rgba(255,255,255,0.06)" strokeWidth="3.5" />
                        <text x="315" y="252" fill="rgba(255,255,255,0.25)" fontSize="8" fontWeight="bold" letterSpacing="0.05em">SARJAPUR ROAD</text>
                        
                        {/* Whitefield Road */}
                        <line x1="280" y1="80" x2="380" y2="180" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
                        <text x="345" y="115" fill="rgba(255,255,255,0.25)" fontSize="8" fontWeight="bold" letterSpacing="0.05em">WHITEFIELD RD</text>

                        {/* Bangalore outline shape (Abstract boundary representation) */}
                        <path
                          d="M 100 50 Q 150 20 280 40 Q 380 100 350 240 Q 300 360 200 380 Q 80 350 50 240 Q 40 100 100 50 Z"
                          stroke="rgba(255,255,255,0.03)"
                          strokeWidth="1.5"
                          fill="none"
                        />

                        {/* Store Pins */}
                        {/* Pin 1: HSR Layout */}
                        <g>
                          <circle cx="220" cy="240" r="14" fill="rgba(242, 195, 25, 0.15)" />
                          <circle cx="220" cy="240" r="6" fill="var(--color-gold)" />
                          <rect x="180" y="206" width="80" height="18" rx="9" fill="rgba(10, 10, 10, 0.85)" stroke="rgba(242, 195, 25, 0.3)" strokeWidth="1" />
                          <text x="220" y="218" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold" letterSpacing="0.05em">HSR LAYOUT</text>
                        </g>

                        {/* Pin 2: Sarjapur Road */}
                        <g>
                          <circle cx="320" cy="240" r="14" fill="rgba(242, 195, 25, 0.15)" />
                          <circle cx="320" cy="240" r="6" fill="var(--color-gold)" />
                          <rect x="280" y="206" width="80" height="18" rx="9" fill="rgba(10, 10, 10, 0.85)" stroke="rgba(242, 195, 25, 0.3)" strokeWidth="1" />
                          <text x="320" y="218" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold" letterSpacing="0.05em">SARJAPUR RD</text>
                        </g>

                        {/* Pin 3: Hosa Road */}
                        <g>
                          <circle cx="140" cy="320" r="14" fill="rgba(242, 195, 25, 0.15)" />
                          <circle cx="140" cy="320" r="6" fill="var(--color-gold)" />
                          <rect x="100" y="286" width="80" height="18" rx="9" fill="rgba(10, 10, 10, 0.85)" stroke="rgba(242, 195, 25, 0.3)" strokeWidth="1" />
                          <text x="140" y="298" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold" letterSpacing="0.05em">HOSA ROAD</text>
                        </g>

                        {/* Pin 4: Whitefield */}
                        <g>
                          <circle cx="330" cy="130" r="14" fill="rgba(242, 195, 25, 0.15)" />
                          <circle cx="330" cy="130" r="6" fill="var(--color-gold)" />
                          <rect x="290" y="96" width="80" height="18" rx="9" fill="rgba(10, 10, 10, 0.85)" stroke="rgba(242, 195, 25, 0.3)" strokeWidth="1" />
                          <text x="330" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold" letterSpacing="0.05em">WHITEFIELD</text>
                        </g>

                        {/* Map Center Marker */}
                        <circle cx="200" cy="200" r="2" fill="rgba(255,255,255,0.3)" />
                      </svg>
                      
                      {/* Map overlay details */}
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '1rem',
                          right: '1.25rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontSize: '0.65rem',
                          color: 'var(--color-muted)',
                        }}
                      >
                        <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-gold)' }} />
                        <span>Active Luxury Studio Pins</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>
              </>
            ) : (currentView === 'booking' || currentView === 'shop') ? (
              <BookingPageView onBack={() => { setCurrentView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
            ) : (
              <ProductCatalog onAddToCart={handleAddToCart} cartItems={cart} initialCategory={shopCategory} onBack={() => { setCurrentView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
            )}

            {/* SECTION 11 — FOOTER */}
            <footer
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderTop: '1px solid var(--border-white)',
                padding: '6rem 0 3rem 0',
                fontSize: '0.85rem',
                color: 'var(--color-muted)',
              }}
            >
              <div className="container">
                <div className="luxury-grid" style={{ marginBottom: '4rem' }}>
                  
                  {/* Col 1: Brand details */}
                  <div style={{ gridColumn: 'span 4' }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                      <img src={logoIcon} alt="Optic Nest Icon" style={{ height: '72px', width: 'auto', margin: '-10px -4px -10px 0' }} />
                      <img src={logoText} alt="Optic Nest Logo Text" style={{ height: '134px', width: 'auto', margin: '-30px 0', marginLeft: '-18px' }} />
                    </div>
                    <p style={{ lineHeight: 1.6, marginBottom: '2rem', paddingRight: '1rem' }}>
                      Optic Nest is Bangalore's most premium luxury eyewear studio, redefining vision diagnostics and personal frame styling.
                    </p>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-white)', letterSpacing: '0.05em' }}>
                      &copy; {new Date().getFullYear()} OPTIC NEST. All rights reserved.
                    </div>
                  </div>

                  {/* Col 2: Navigation Links */}
                  <div style={{ gridColumn: 'span 3', paddingLeft: '2rem' }}>
                    <h4 style={{ color: 'var(--color-white)', fontSize: '0.9rem', marginBottom: '1.5rem', letterSpacing: '0.05em' }}>DESTINATIONS</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {['Experience', 'Collections', 'Showrooms', 'Booking'].map((item) => (
                        <button
                          key={item}
                          onClick={() => scrollToSection(item.toLowerCase())}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--color-muted)',
                            textAlign: 'left',
                            cursor: 'pointer',
                            transition: 'color 0.2s ease',
                            fontSize: '0.8rem',
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-gold)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--color-muted)'; }}
                        >
                          {item === 'Booking' ? 'Book Appointment' : `Optic Nest ${item}`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Col 3: Diagnostics info */}
                  <div style={{ gridColumn: 'span 2' }}>
                    <h4 style={{ color: 'var(--color-white)', fontSize: '0.9rem', marginBottom: '1.5rem', letterSpacing: '0.05em' }}>TECHNOLOGY</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.8rem' }}>
                      <div>ZEISS SmartLife</div>
                      <div>Crizal Anti-Reflective</div>
                      <div>Blue Shield Block</div>
                      <div>Progressive Precision</div>
                      <div>3D Corneal Mapping</div>
                    </div>
                  </div>

                  {/* Col 4: Contact details */}
                  <div style={{ gridColumn: 'span 3' }}>
                    <h4 style={{ color: 'var(--color-white)', fontSize: '0.9rem', marginBottom: '1.5rem', letterSpacing: '0.05em' }}>INQUIRIES</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <Phone size={14} color="var(--color-gold)" />
                        <span>+91 98860 09067</span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <Mail size={14} color="var(--color-gold)" />
                        <span>sales@opticnest.in</span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <MapPin size={14} color="var(--color-gold)" />
                        <span>HSR Layout, Bangalore</span>
                      </div>
                    </div>
                  </div>

                </div>


              </div>
            </footer>

            {/* Review Details Modal */}
            <AnimatePresence>
              {activeReviewModal && (
                <div
                  style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(5, 5, 5, 0.85)',
                    backdropFilter: 'blur(10px)',
                    zIndex: 99999,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '2rem',
                  }}
                  onClick={() => setActiveReviewModal(null)}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                    style={{
                      width: '100%',
                      maxWidth: '550px',
                      background: 'rgba(18, 18, 18, 0.9)',
                      border: '1px solid var(--border-gold)',
                      borderRadius: '24px',
                      padding: '2.5rem',
                      boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
                      position: 'relative',
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => setActiveReviewModal(null)}
                      style={{
                        position: 'absolute',
                        top: '1.25rem',
                        right: '1.25rem',
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-muted)',
                        cursor: 'pointer',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-gold)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-muted)'}
                    >
                      <X size={20} />
                    </button>

                    <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '1rem' }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span key={star} style={{ color: 'var(--color-gold)', fontSize: '1.2rem' }}>★</span>
                      ))}
                    </div>

                    <p
                      style={{
                        fontSize: '1.05rem',
                        lineHeight: 1.7,
                        color: 'var(--color-grey)',
                        marginBottom: '2rem',
                        fontStyle: 'normal',
                      }}
                    >
                      "{activeReviewModal.text}"
                    </p>

                    <div style={{ borderTop: '1px solid var(--border-white)', paddingTop: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h4 style={{ fontSize: '1.1rem', color: 'var(--color-white)', fontWeight: 600 }}>{activeReviewModal.name}</h4>
                      <div
                        style={{
                          fontSize: '0.7rem',
                          letterSpacing: '0.07em',
                          color: 'var(--color-gold)',
                          textTransform: 'uppercase',
                          fontWeight: 600,
                          border: '1px solid var(--border-gold)',
                          padding: '0.25rem 0.6rem',
                          borderRadius: '4px',
                        }}
                      >
                        Verified Client
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Shopping Cart Drawer */}
            <CartDrawer
              isOpen={isCartOpen}
              onClose={() => setIsCartOpen(false)}
              cartItems={cart}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveFromCart}
            />

          </motion.div>
        )}
      </AnimatePresence>
    </ReactLenis>
  );
}

export default App;
