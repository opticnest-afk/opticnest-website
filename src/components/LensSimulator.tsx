import React, { useState, useRef, useEffect } from 'react';

// Bangalore skyline is the high-contrast backdrop
import bangaloreSkyline from '../assets/bangalore_skyline.png';

type TechType = 'clarity' | 'blueblock' | 'antiglare';

export const LensSimulator: React.FC = () => {
  const [tech, setTech] = useState<TechType>('clarity');
  const [lensPos, setLensPos] = useState({ x: 50, y: 50 }); // in percentages (0 to 100)
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    // Calculate percentages relative to container
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Constrain to keep lens mostly inside the container
    setLensPos({
      x: Math.max(5, Math.min(95, x)),
      y: Math.max(5, Math.min(95, y)),
    });
  };

  // Automated lens movement when not hovered, to guide the user visually
  useEffect(() => {
    if (isHovered) return;

    let angle = 0;
    const interval = setInterval(() => {
      angle += 0.02;
      const x = 50 + Math.cos(angle) * 25;
      const y = 50 + Math.sin(angle * 1.5) * 15;
      setLensPos({ x, y });
    }, 30);

    return () => clearInterval(interval);
  }, [isHovered]);

  // Description copy for each tech type
  const techDetails = {
    clarity: {
      title: 'ZEISS SmartLife Precision',
      description: 'Experience edge-to-edge clarity optimized for modern mobile-connected lifestyles. Reduces peripheral distortion by up to 80% compared to conventional lenses.',
      labelInside: 'ZEISS High-Precision Vision',
      labelOutside: 'Standard Uncorrected Blur',
    },
    blueblock: {
      title: 'Optic Nest Blue-Shield',
      description: 'Sophisticated blue-light filtration that blocks harmful high-energy visible light while letting helpful turquoise blue pass. Prevents digital eye strain.',
      labelInside: 'Blue Shield Protected',
      labelOutside: 'Raw Screen Radiation',
    },
    antiglare: {
      title: 'Essilor Crizal Anti-Reflective',
      description: 'Eliminates 99% of distracting lens reflections and glare blooms from night driving headlights and backlights, enhancing safety and nighttime contrast.',
      labelInside: 'Anti-Glare Clarity',
      labelOutside: 'Distracting Halos & Glare',
    },
  };

  return (
    <div style={{ width: '100%' }}>
      {/* Tech Tabs Selector */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          marginBottom: '2.5rem',
          flexWrap: 'wrap',
        }}
      >
        {(['clarity', 'blueblock', 'antiglare'] as TechType[]).map((type) => (
          <button
            key={type}
            onClick={() => setTech(type)}
            className="btn-secondary"
            style={{
              borderColor: tech === type ? 'var(--color-gold)' : 'var(--border-white)',
              color: tech === type ? 'var(--color-gold)' : 'var(--color-white)',
              padding: '0.75rem 1.75rem',
              fontSize: '0.8rem',
            }}
          >
            {type === 'clarity' && 'Precision Clarity'}
            {type === 'blueblock' && 'Blue Light Filter'}
            {type === 'antiglare' && 'Anti-Reflective'}
          </button>
        ))}
      </div>

      <div className="luxury-grid" style={{ alignItems: 'center' }}>
        
        {/* Simulator Screen */}
        <div
          className="glass-panel"
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            gridColumn: 'span 7',
            height: '420px',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'none', // hide cursor inside to show the floating lens
            borderRadius: '16px',
            border: '1px solid var(--border-white)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
          }}
        >
          {/* BACKGROUND LAYER: The blurred or glare-heavy simulation */}
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundImage: `url(${bangaloreSkyline})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter:
                tech === 'clarity'
                  ? 'blur(8px) brightness(0.7)'
                  : tech === 'blueblock'
                  ? 'blur(0px) brightness(0.9) contrast(0.9) sepia(0.0) drop-shadow(0px 0px 0px)' // normal
                  : 'blur(1px) brightness(1.2)', // antiglare glare mode (washed out)
              transition: 'filter 0.5s ease',
            }}
          />

          {/* Glare overlay simulation for Anti-Glare mode */}
          {tech === 'antiglare' && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle at 35% 40%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 25%), radial-gradient(circle at 75% 60%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 20%)',
                mixBlendMode: 'screen',
                pointerEvents: 'none',
              }}
            />
          )}

          {/* Blue tint overlay simulation for Blue Light mode */}
          {tech === 'blueblock' && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(0, 110, 255, 0.12)',
                mixBlendMode: 'color-burn',
                pointerEvents: 'none',
              }}
            />
          )}

          {/* Label indicating outer view */}
          <div
            style={{
              position: 'absolute',
              bottom: '1rem',
              left: '1rem',
              backgroundColor: 'rgba(5, 5, 5, 0.75)',
              padding: '0.4rem 0.8rem',
              borderRadius: '4px',
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              border: '1px solid var(--border-white)',
              zIndex: 10,
            }}
          >
            {techDetails[tech].labelOutside}
          </div>

          {/* FLOATING LENS: Double masked layer, high-precision clarity inside */}
          <div
            style={{
              position: 'absolute',
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              border: '2px solid var(--color-gold)',
              boxShadow: '0 15px 40px rgba(0,0,0,0.8), inset 0 0 25px rgba(242,195,25,0.15)',
              left: `${lensPos.x}%`,
              top: `${lensPos.y}%`,
              transform: 'translate(-50%, -50%)',
              overflow: 'hidden',
              pointerEvents: 'none', // clicks pass through to container
              backgroundColor: 'transparent',
              zIndex: 15,
            }}
          >
            {/* Glass reflection glare inside the lens */}
            <div
              style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.0) 50%, rgba(242,195,25,0.02) 100%)',
                transform: 'rotate(25deg)',
                zIndex: 5,
              }}
            />

            {/* Inner text for lens brand tag */}
            <div
              style={{
                position: 'absolute',
                top: '12%',
                left: '50%',
                transform: 'translateX(-50%)',
                color: 'var(--color-gold)',
                fontSize: '0.55rem',
                letterSpacing: '0.2em',
                fontWeight: 700,
                textTransform: 'uppercase',
                zIndex: 6,
                textShadow: '0 2px 4px rgba(0,0,0,0.8)',
              }}
            >
              OPTIC NEST
            </div>

            {/* SHARP IMAGE INSIDE LENS: Offset in opposite direction to align background */}
            <div
              style={{
                width: `${containerRef.current?.clientWidth || 700}px`,
                height: `${containerRef.current?.clientHeight || 420}px`,
                position: 'absolute',
                backgroundImage: `url(${bangaloreSkyline})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                // Offset calculation based on lens percentage coordinates
                left: `calc(90px - ${(lensPos.x / 100) * (containerRef.current?.clientWidth || 700)}px)`,
                top: `calc(90px - ${(lensPos.y / 100) * (containerRef.current?.clientHeight || 420)}px)`,
                // Slight magnification (1.05x scale) for genuine glass lens refraction effect
                transform: 'scale(1.04)',
                transformOrigin: 'center',
                filter: tech === 'blueblock' ? 'brightness(1.0) contrast(1.05) sepia(0.08) hue-rotate(-10deg)' : 'none', // slight warm tint for blue blocking
                transition: 'filter 0.5s ease',
              }}
            />

            {/* Label inside lens */}
            <div
              style={{
                position: 'absolute',
                bottom: '12%',
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: 'rgba(242, 195, 25, 0.95)',
                color: 'var(--bg-primary)',
                padding: '0.2rem 0.5rem',
                borderRadius: '3px',
                fontSize: '0.5rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                whiteSpace: 'nowrap',
                textTransform: 'uppercase',
                zIndex: 6,
              }}
            >
              {techDetails[tech].labelInside}
            </div>
          </div>
        </div>

        {/* Text Details & Brand Info */}
        <div
          style={{
            gridColumn: 'span 5',
            paddingLeft: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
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
            Precision Tech Simulation
          </div>
          <h3
            style={{
              fontSize: '2rem',
              lineHeight: 1.2,
              marginBottom: '1.25rem',
            }}
          >
            {techDetails[tech].title}
          </h3>
          <p
            style={{
              color: 'var(--color-grey)',
              lineHeight: 1.7,
              marginBottom: '2rem',
              fontSize: '0.95rem',
              opacity: 0.85,
            }}
          >
            {techDetails[tech].description}
          </p>

          <div
            style={{
              borderLeft: '2px solid var(--color-gold)',
              paddingLeft: '1.25rem',
              fontSize: '0.85rem',
              fontStyle: 'italic',
              color: 'var(--color-muted)',
              lineHeight: 1.5,
            }}
          >
            "Hover and slide your cursor over the cityscape to test the lens filtration features in real time."
          </div>
        </div>

      </div>
    </div>
  );
};
