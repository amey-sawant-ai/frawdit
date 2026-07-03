"use client";

import React, { useEffect, useState, useMemo } from 'react';
import { worldMapDots } from './dotted_map_coords';

export interface DottedEarthMapProps {
  /** Color of the map dots and accents (default: muted sage green '#5BA880') */
  dotColor?: string;
  /** Background color of the container (default: matte ink navy '#090D1A') */
  backgroundColor?: string;
  /** Controls opacity variation for the pulsing dots, value between 0 and 1 (default: 0.5) */
  pulseIntensity?: number;
  /** Show the regional animated connection arcs (default: true) */
  showConnections?: boolean;
  /** Show the outer circular radar grid (default: true) */
  showRing?: boolean;
  /** Base radius of the SVG circles (default: 1.2) */
  dotSize?: number;
  /** Additional CSS class names appended to the container */
  className?: string;
}

const connectionPaths = [
  { d: "M 280 160 Q 385 120 490 140", delay: "0s", duration: "5s" },
  { d: "M 490 140 Q 645 110 800 180", delay: "1.5s", duration: "6s" },
  { d: "M 800 180 Q 830 285 860 390", delay: "3s", duration: "4.5s" },
  { d: "M 280 160 Q 325 250 370 340", delay: "0.8s", duration: "5.5s" },
  { d: "M 370 340 Q 470 305 570 270", delay: "2.2s", duration: "7s" },
  { d: "M 570 270 Q 685 225 800 180", delay: "4s", duration: "6.5s" },
];

export const DottedEarthMap: React.FC<DottedEarthMapProps> = ({
  dotColor = '#5BA880',
  backgroundColor = '#090D1A',
  pulseIntensity = 0.5,
  showConnections = true,
  showRing = true,
  dotSize = 1.6,
  className = '',
}) => {
  const [mounted, setMounted] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1200);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => setViewportWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Responsive filtering:
  // On smaller screens, skip dots to increase spacing (reduce density) and prevent rendering clutter.
  // Mobile (< 640px): skip rate = 3 (renders ~2000 dots) and increase dot size slightly for better visibility.
  // Tablet (< 1024px): skip rate = 2 (renders ~3000 dots).
  // Desktop: skip rate = 1 (renders all ~6070 dots).
  const skipRate = !mounted ? 1 : viewportWidth < 640 ? 3 : viewportWidth < 1024 ? 2 : 1;
  const finalDotSize = !mounted ? dotSize : viewportWidth < 640 ? dotSize * 1.4 : dotSize;

  // Filter and prepare coordinates
  const visibleDots = useMemo(() => {
    return worldMapDots.filter((_, idx) => idx % skipRate === 0);
  }, [skipRate]);

  return (
    <div
      className={`relative overflow-hidden w-full rounded-2xl flex items-center justify-center select-none ${className}`}
      style={{ backgroundColor, aspectRatio: '2/1' }}
      role="img"
      aria-label="Dotted vector map of the world showing interconnected safe network nodes"
    >
      {/* Keyframe animations injected globally inside a scoped wrapper */}
      <style>{`
        @keyframes dotPulse {
          0%, 100% { opacity: 0.25; transform: scale(0.85); }
          50% { opacity: 1; transform: scale(1.3); }
        }
        @keyframes radarScan {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes moveParticle {
          0% { stroke-dashoffset: 240; }
          100% { stroke-dashoffset: 0; }
        }
        .animate-radar-sweep {
          transform-origin: 500px 250px;
          animation: radarScan 18s linear infinite;
        }
        .animate-connection-particle {
          stroke-dasharray: 8 200;
          animation: moveParticle 6s linear infinite;
        }
        .map-dot {
          transform-box: fill-box;
          transform-origin: center;
          transition: opacity 0.3s ease, fill 0.3s ease;
        }
      `}</style>

      <svg
        viewBox="0 0 1000 500"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Faint Concentric Radar Rings */}
        {showRing && (
          <g opacity="0.06">
            <circle cx="500" cy="250" r="240" fill="none" stroke={dotColor} strokeWidth="1" strokeDasharray="3 9" />
            <circle cx="500" cy="250" r="200" fill="none" stroke={dotColor} strokeWidth="0.5" />
            <circle cx="500" cy="250" r="160" fill="none" stroke={dotColor} strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="500" cy="250" r="120" fill="none" stroke={dotColor} strokeWidth="0.5" />
          </g>
        )}

        {/* Radar Scanning Line */}
        {showRing && (
          <line
            x1="500"
            y1="250"
            x2="500"
            y2="30"
            stroke={dotColor}
            strokeWidth="1"
            className="animate-radar-sweep"
            opacity="0.12"
          />
        )}

        {/* Connection Arcs between major trust hubs */}
        {showConnections && (
          <g>
            {connectionPaths.map((conn, idx) => (
              <g key={idx}>
                {/* Underlay Path */}
                <path
                  d={conn.d}
                  fill="none"
                  stroke={dotColor}
                  strokeWidth="0.8"
                  opacity="0.06"
                />
                {/* Flow Particle */}
                <path
                  d={conn.d}
                  fill="none"
                  stroke={dotColor}
                  strokeWidth="1.2"
                  className="animate-connection-particle"
                  style={{
                    animationDelay: conn.delay,
                    animationDuration: conn.duration,
                  }}
                  opacity="0.45"
                />
              </g>
            ))}
          </g>
        )}

        {/* Vector Dots Grid */}
        <g fill={dotColor}>
          {visibleDots.map(([x, y], idx) => {
            // Assign approximately 8% of the dots a pulse animation
            const isPulsing = idx % 12 === 0;
            
            const dotStyle: React.CSSProperties | undefined = isPulsing
              ? {
                  animation: `dotPulse ${1.5 + (idx % 4) * 0.4}s infinite ease-in-out`,
                  animationDelay: `${(idx % 8) * 0.2}s`,
                  opacity: 1,
                }
              : {
                  opacity: 0.65,
                };

            return (
              <circle
                key={idx}
                cx={x}
                cy={y}
                r={finalDotSize}
                className="map-dot"
                style={dotStyle}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
};

export default DottedEarthMap;
