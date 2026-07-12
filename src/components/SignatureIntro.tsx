import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

interface SignatureIntroProps {
  onComplete: () => void;
}

export const SignatureIntro: React.FC<SignatureIntroProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'darkness' | 'iris' | 'pupil' | 'logo' | 'complete'>('darkness');
  const [mouseActive, setMouseActive] = useState(true);

  // Mouse coordinate tracking for the elegant pupil movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Springs for smooth, dampened cursor tracking
  const springX = useSpring(mouseX, { stiffness: 40, damping: 12 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 12 });

  useEffect(() => {
    // Optimized snppier stage timings
    const irisTimer = setTimeout(() => setStage('iris'), 300);
    const pupilTimer = setTimeout(() => setStage('pupil'), 1000);
    const logoTimer = setTimeout(() => setStage('logo'), 1800);
    const endTimer = setTimeout(() => {
      setMouseActive(false);
      onComplete();
    }, 3300);

    const handleMouseMove = (e: MouseEvent) => {
      if (!mouseActive) return;
      const { innerWidth, innerHeight } = window;
      // Calculate normalized position from center (-0.5 to 0.5)
      const x = (e.clientX / innerWidth) - 0.5;
      const y = (e.clientY / innerHeight) - 0.5;
      // Max displacement is 18px in any direction
      mouseX.set(x * 18);
      mouseY.set(y * 18);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      clearTimeout(irisTimer);
      clearTimeout(pupilTimer);
      clearTimeout(logoTimer);
      clearTimeout(endTimer);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [onComplete, mouseActive, mouseX, mouseY]);

  // Handle skip transition
  const handleSkip = () => {
    setStage('complete');
    onComplete();
  };

  return (
    <motion.div
      className="intro-overlay"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: '#050505',
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
    >
      {/* Background lens reflection highlights */}
      <div className="lens-reflection-1 animate-float-1" style={{ top: '-10%', left: '-10%', opacity: 0.15 }} />
      <div className="lens-reflection-2 animate-float-2" style={{ bottom: '-15%', right: '-10%', opacity: 0.1 }} />

      {/* Subtle background optical blueprint vectors */}
      <svg
        style={{
          position: 'absolute',
          width: '70%',
          height: '70%',
          opacity: 0.04,
          pointerEvents: 'none',
          zIndex: 0,
        }}
        viewBox="0 0 500 500"
      >
        {/* Concentric diagnostic alignment rings */}
        <circle cx="250" cy="250" r="100" stroke="#FFFFFF" strokeWidth="1" fill="none" strokeDasharray="4 6" />
        <circle cx="250" cy="250" r="180" stroke="#F2C319" strokeWidth="1.5" fill="none" strokeDasharray="1 15" />
        <circle cx="250" cy="250" r="220" stroke="#FFFFFF" strokeWidth="1" fill="none" />
        {/* Alignment axes */}
        <line x1="50" y1="250" x2="450" y2="250" stroke="#FFFFFF" strokeWidth="0.5" strokeDasharray="2 10" />
        <line x1="250" y1="50" x2="250" y2="450" stroke="#FFFFFF" strokeWidth="0.5" strokeDasharray="2 10" />
        {/* 45-deg ticks */}
        <line x1="108" y1="108" x2="392" y2="392" stroke="#F2C319" strokeWidth="0.5" opacity="0.5" />
        <line x1="108" y1="392" x2="392" y2="108" stroke="#F2C319" strokeWidth="0.5" opacity="0.5" />
      </svg>

      {/* Center Logo construction */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', position: 'relative', zIndex: 10 }}>
        
        {/* The Eye Logo SVG */}
        <svg
          width="200"
          height="140"
          viewBox="0 0 200 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: 'visible' }}
        >
          {/* Dynamic Iris (Outer Golden Ring/Circle) */}
          {stage !== 'darkness' && (
            <motion.circle
              cx="100"
              cy="55"
              r="24"
              stroke="#F2C319"
              strokeWidth="5"
              fill="rgba(242, 195, 25, 0.05)"
              initial={{ pathLength: 0, opacity: 0, scale: 0.8 }}
              animate={{
                pathLength: 1,
                opacity: 1,
                scale: 1,
              }}
              style={{
                x: springX,
                y: springY,
              }}
              transition={{
                pathLength: { duration: 1.5, ease: 'easeInOut' },
                opacity: { duration: 0.8 },
                scale: { duration: 1.2, ease: 'easeOut' },
              }}
            />
          )}

          {/* Dynamic Pupil (Aperture Focus Animation) */}
          {stage === 'pupil' || stage === 'logo' ? (
            <motion.circle
              cx="100"
              cy="55"
              r="11"
              fill="#050505"
              stroke="#F2C319"
              strokeWidth="2.5"
              initial={{ scale: 3, opacity: 0 }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              style={{
                x: springX,
                y: springY,
              }}
              transition={{
                scale: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }, // camera focus ease
                opacity: { duration: 0.5 },
              }}
            />
          ) : null}

          {/* Pupil Glint (White Reflection Spot) */}
          {stage === 'pupil' || stage === 'logo' ? (
            <motion.circle
              cx="106"
              cy="49"
              r="3.5"
              fill="#FFFFFF"
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 0.9,
                scale: 1,
              }}
              style={{
                x: springX,
                y: springY,
              }}
              transition={{ delay: 0.6, duration: 0.6 }}
            />
          ) : null}

          {/* Organic white curved swooshes (Lower eyelids/nest) */}
          {stage === 'logo' && (
            <>
              {/* Upper White Swoosh */}
              <motion.path
                d="M 50 82 Q 100 106 150 82 C 120 94 80 94 50 82 Z"
                fill="#FFFFFF"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />
              {/* Lower White Swoosh */}
              <motion.path
                d="M 62 90 Q 100 113 138 90 C 114 101 86 101 62 90 Z"
                fill="rgba(255, 255, 255, 0.8)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.8 }}
                transition={{ delay: 0.2, duration: 1.0, ease: 'easeInOut' }}
              />
            </>
          )}
        </svg>

        {/* Logo Text Fading In */}
        <AnimatePresence>
          {stage === 'logo' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, ease: 'easeOut' }}
              style={{
                fontFamily: 'var(--font-title)',
                display: 'flex',
                gap: '0.45rem',
                fontSize: '1.8rem',
                fontWeight: 800,
                letterSpacing: '0.15em',
                userSelect: 'none',
              }}
            >
              {/* OPTIC */}
              <span className="text-gold">O</span>
              <span>P</span>
              <span>T</span>
              <span className="text-gold">I</span>
              <span>C</span>
              
              {/* Spacer */}
              <span style={{ width: '10px' }} />

              {/* NEST */}
              <span>N</span>
              <span className="text-gold">E</span>
              <span>S</span>
              <span>T</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Elegant Sub-label */}
        {stage === 'logo' && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.75rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: '#FFFFFF',
              marginTop: '-1rem',
            }}
          >
            Bangalore
          </motion.p>
        )}
      </div>

      {/* Skip Button */}
      <motion.button
        onClick={handleSkip}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        whileHover={{ opacity: 0.8, color: '#F2C319' }}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          right: '3rem',
          background: 'none',
          border: 'none',
          color: '#FFFFFF',
          fontFamily: 'var(--font-title)',
          fontSize: '0.75rem',
          letterSpacing: '0.15em',
          cursor: 'pointer',
          textTransform: 'uppercase',
          padding: '0.5rem 1rem',
          transition: 'all 0.3s ease',
        }}
      >
        Skip Experience
      </motion.button>

      {/* Aesthetic status loading bar at the top */}
      <motion.div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '2px',
          backgroundColor: '#F2C319',
          width: '0%',
        }}
        animate={{ width: '100%' }}
        transition={{ duration: 3.3, ease: 'easeInOut' }}
      />
    </motion.div>
  );
};
