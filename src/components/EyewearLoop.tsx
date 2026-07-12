import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type ShapeType = 'geometric' | 'aviator' | 'round';

export const EyewearLoop: React.FC = () => {
  const [shape, setShape] = useState<ShapeType>('geometric');
  const [reflection, setReflection] = useState(false);
  const [tint, setTint] = useState(false);
  const [loopStage, setLoopStage] = useState(1);

  // Control loop cycle
  useEffect(() => {
    const cycle = setInterval(() => {
      setLoopStage((prev) => {
        const next = prev === 3 ? 1 : prev + 1;
        
        // Execute stages based on loop step
        if (next === 1) {
          // Stage 1: Shape Morphing
          setReflection(false);
          setTint(false);
          // Cycle shapes
          setTimeout(() => setShape('aviator'), 1000);
          setTimeout(() => setShape('round'), 2500);
          setTimeout(() => setShape('geometric'), 4000);
        } else if (next === 2) {
          // Stage 2: Lens Technology (Anti-reflective sweep)
          setReflection(true);
          setTint(false);
        } else if (next === 3) {
          // Stage 3: Intelligent Transitions (Photochromic Tint)
          setReflection(false);
          setTint(true);
        }
        
        return next;
      });
    }, 5000); // 5 seconds per stage

    // Trigger initial shape transitions for stage 1
    setTimeout(() => setShape('aviator'), 1000);
    setTimeout(() => setShape('round'), 2500);
    setTimeout(() => setShape('geometric'), 4000);

    return () => clearInterval(cycle);
  }, []);

  // SVG Paths for morphing left & right rims
  const leftRimPaths = {
    // 6-point hexagon geometric shape
    geometric: "M 50,50 L 58,35 L 82,35 L 90,50 L 82,65 L 58,65 Z",
    // Teardrop aviator shape
    aviator: "M 50,45 C 50,30 90,30 90,45 C 90,60 76,73 62,71 C 52,70 50,55 50,45",
    // Perfect round shape
    round: "M 50,50 A 20,20 0 1,0 90,50 A 20,20 0 1,0 50,50"
  };

  const rightRimPaths = {
    // 6-point hexagon geometric shape
    geometric: "M 110,50 L 118,35 L 142,35 L 150,50 L 142,65 L 118,65 Z",
    // Teardrop aviator shape
    aviator: "M 110,45 C 110,30 150,30 150,45 C 150,55 148,70 138,71 C 124,73 110,60 110,45",
    // Perfect round shape
    round: "M 110,50 A 20,20 0 1,0 150,50 A 20,20 0 1,0 110,50"
  };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      {/* Cinematic Studio Backdrop with dynamic lighting */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: tint 
            ? 'radial-gradient(circle, rgba(242,195,25,0.08) 0%, rgba(5,5,5,0) 80%)' // sunlight glow in tint stage
            : 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, rgba(5,5,5,0) 70%)',
          transition: 'background 2.0s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'none',
        }}
      />

      {/* Frame Container */}
      <div
        style={{
          width: '90%',
          maxWidth: '440px',
          aspectRatio: '1.2 / 1',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Animated Specs Graphic */}
        <svg
          viewBox="30 20 140 60"
          width="100%"
          height="100%"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: 'visible' }}
        >
          {/* Gradients */}
          <defs>
            {/* Violet-blue Anti-reflective reflection gradient */}
            <linearGradient id="lensReflect" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.0)" />
              <stop offset="30%" stopColor="rgba(120, 0, 255, 0.0)" />
              <stop offset="50%" stopColor="rgba(0, 195, 255, 0.45)" />
              <stop offset="65%" stopColor="rgba(130, 0, 255, 0.5)" />
              <stop offset="80%" stopColor="rgba(255, 255, 255, 0.0)" />
            </linearGradient>
          </defs>

          {/* Temples (Side arms of glasses going back into perspective) */}
          <path d="M 32,48 L 50,45" stroke="var(--color-gold)" strokeWidth="1" opacity="0.6" />
          <path d="M 168,48 L 150,45" stroke="var(--color-gold)" strokeWidth="1" opacity="0.6" />

          {/* Bridge (Connects left & right rims) */}
          <path d="M 90,46 Q 100,41 110,46" stroke="var(--color-gold)" strokeWidth="2.5" />
          <path d="M 92,42 Q 100,38 108,42" stroke="var(--color-gold)" strokeWidth="1.2" opacity="0.8" />

          {/* LEFT LENS (Tint and Reflection) */}
          <g>
            {/* The Lens glass path that morphs shapes */}
            <motion.path
              d={leftRimPaths[shape]}
              fill={tint ? "rgba(22, 22, 22, 0.88)" : "rgba(255, 255, 255, 0.04)"}
              animate={{ d: leftRimPaths[shape] }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{
                transition: 'fill 2.0s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />

            {/* Anti-reflective Blue sweep overlay */}
            {reflection && (
              <motion.path
                d={leftRimPaths[shape]}
                fill="url(#lensReflect)"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.0 }}
              />
            )}
          </g>

          {/* RIGHT LENS (Tint and Reflection) */}
          <g>
            {/* The Lens glass path that morphs shapes */}
            <motion.path
              d={rightRimPaths[shape]}
              fill={tint ? "rgba(22, 22, 22, 0.88)" : "rgba(255, 255, 255, 0.04)"}
              animate={{ d: rightRimPaths[shape] }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{
                transition: 'fill 2.0s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />

            {/* Anti-reflective Blue sweep overlay */}
            {reflection && (
              <motion.path
                d={rightRimPaths[shape]}
                fill="url(#lensReflect)"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.0 }}
              />
            )}
          </g>

          {/* LEFT RIM (Gold frame container that morphs shapes) */}
          <motion.path
            d={leftRimPaths[shape]}
            stroke="var(--color-gold)"
            strokeWidth="2.2"
            animate={{ d: leftRimPaths[shape] }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* RIGHT RIM (Gold frame container that morphs shapes) */}
          <motion.path
            d={rightRimPaths[shape]}
            stroke="var(--color-gold)"
            strokeWidth="2.2"
            animate={{ d: rightRimPaths[shape] }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
      </div>

      {/* Stage indicators at the bottom */}
      <div
        style={{
          display: 'flex',
          gap: '1.5rem',
          marginTop: '1.5rem',
        }}
      >
        {[
          { label: 'FRAME MORPH', active: loopStage === 1 || (loopStage === 2 && !reflection) },
          { label: 'LENS COATINGS', active: loopStage === 2 && reflection },
          { label: 'INTELLIGENT TINT', active: loopStage === 3 && tint },
        ].map((item, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <span
              style={{
                fontSize: '0.6rem',
                fontFamily: 'var(--font-title)',
                fontWeight: 700,
                letterSpacing: '0.1em',
                color: item.active ? 'var(--color-gold)' : 'var(--color-muted)',
                transition: 'color 0.5s ease',
              }}
            >
              {item.label}
            </span>
            <div
              style={{
                height: '2px',
                width: '30px',
                backgroundColor: item.active ? 'var(--color-gold)' : 'rgba(255, 255, 255, 0.1)',
                transition: 'background-color 0.5s ease',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
