import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Slide images
import landscape1 from '../assets/hero_landscape_1.png';
import landscape2 from '../assets/hero_landscape_2.jpg';
import landscape3 from '../assets/hero_landscape_3.png';
import landscape4 from '../assets/hero_landscape_4.png';
import landscape5 from '../assets/hero_landscape_5.png';

interface HeroSlideshowProps {
  scrollToSection: (id: string) => void;
  setCursorHovered: (hovered: boolean) => void;
}

interface Slide {
  image: string;
  headline: string;
  subLabel: string;
}

const slides: Slide[] = [
  {
    image: landscape1,
    headline: "Vision Meets Precision.",
    subLabel: "SYSTEM INITIALIZED: OPTIC NEST VERTEX"
  },
  {
    image: landscape2,
    headline: "Coated for Ultimate Clarity.",
    subLabel: "PARTNERED WITH ZEISS & ESSILOR EXPERTS"
  },
  {
    image: landscape3,
    headline: "Intelligent Environmental Adaptation.",
    subLabel: "TECH: AUTOMATIC UV LIGHT TRANSITION"
  },
  {
    image: landscape4,
    headline: "Curated Aesthetics. Built to Last.",
    subLabel: "PREMIUM ACETATE & ULTRALIGHT TITANIUM"
  },
  {
    image: landscape5,
    headline: "Engineered Digitally. Rooted Physically.",
    subLabel: "LOCATIONS: HSR • HOSA ROAD • WHITEFIELD"
  }
];

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({ scrollToSection, setCursorHovered }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<any>(null);
  const startTimeRef = useRef<number>(Date.now());
  const [progress, setProgress] = useState(0);

  const slideDuration = 6000; // 6 seconds per slide

  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    startTimeRef.current = Date.now();
    const intervalTime = 50; // Update progress bar every 50ms
    
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min((elapsed / slideDuration) * 100, 100);
      setProgress(pct);

      if (elapsed >= slideDuration) {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        startTimeRef.current = Date.now();
        setProgress(0);
      }
    }, intervalTime);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, currentSlide]);

  const handleIndicatorClick = (index: number) => {
    setCurrentSlide(index);
    startTimeRef.current = Date.now();
    setProgress(0);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    startTimeRef.current = Date.now();
    setProgress(0);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    startTimeRef.current = Date.now();
    setProgress(0);
  };

  return (
    <div 
      className="hero-slideshow-wrapper"
      onMouseEnter={() => {
        setIsPaused(true);
        setCursorHovered(true);
      }}
      onMouseLeave={() => {
        setIsPaused(false);
        setCursorHovered(false);
      }}
    >
      {/* Background Slideshow Images */}
      <div className="slideshow-image-container glass-panel">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: 'easeInOut' }}
            className="slideshow-image-slide"
          >
            <motion.img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].headline}
              initial={{ scale: 1.06 }}
              animate={{ scale: 1.0 }}
              transition={{ duration: 6, ease: 'easeOut' }}
              className="slideshow-image-element"
            />
            {/* Subtle dark gradient overlay to ensure high contrast text overlay readability */}
            <div className="slideshow-image-overlay" />
          </motion.div>
        </AnimatePresence>

        {/* Subtle Navigation Arrows inside the image container */}
        <button 
          className="slideshow-arrow arrow-left" 
          onClick={(e) => {
            e.stopPropagation();
            handlePrevSlide();
          }}
          aria-label="Previous Slide"
          onMouseEnter={() => setCursorHovered(true)}
          onMouseLeave={() => setCursorHovered(false)}
        >
          <ChevronLeft size={22} />
        </button>
        <button 
          className="slideshow-arrow arrow-right" 
          onClick={(e) => {
            e.stopPropagation();
            handleNextSlide();
          }}
          aria-label="Next Slide"
          onMouseEnter={() => setCursorHovered(true)}
          onMouseLeave={() => setCursorHovered(false)}
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Foreground Content Card (Text Overlay) */}
      <div className="slideshow-content-overlay">
        <div className="slideshow-text-block">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ width: '100%', display: 'flex', flexDirection: 'column' }}
            >
              {/* Bold Headline is now on top */}
              <h1 className="hero-slide-headline">
                {slides[currentSlide].headline}
              </h1>
              {/* Monospaced Sub-label is now below */}
              <span className="hero-slide-sublabel">
                {slides[currentSlide].subLabel}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="hero-slide-ctas"
          >
            <button
              onClick={() => scrollToSection('booking')}
              onMouseEnter={() => setCursorHovered(true)}
              onMouseLeave={() => setCursorHovered(false)}
              className="btn-primary"
            >
              Book an Eye Test
            </button>
            <button
              onClick={() => scrollToSection('collections')}
              onMouseEnter={() => setCursorHovered(true)}
              onMouseLeave={() => setCursorHovered(false)}
              className="btn-secondary"
            >
              Explore Collections
            </button>
          </motion.div>
        </div>

        {/* Minimalist Indicators */}
        <div className="slideshow-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => handleIndicatorClick(index)}
              style={{
                background: 'none',
                border: 'none',
                padding: '10px 0',
                cursor: 'pointer',
                flex: 1,
                maxWidth: '60px',
                outline: 'none'
              }}
            >
              <div
                style={{
                  height: '2px',
                  width: '100%',
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  position: 'relative',
                  borderRadius: '2px',
                  overflow: 'hidden'
                }}
              >
                {index === currentSlide && (
                  <motion.div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      height: '100%',
                      backgroundColor: 'var(--color-gold)',
                      width: `${progress}%`
                    }}
                    transition={{ ease: 'linear' }}
                  />
                )}
                {index < currentSlide && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      height: '100%',
                      backgroundColor: 'var(--color-white)',
                      width: '100%',
                      opacity: 0.5
                    }}
                  />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
