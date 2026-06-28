'use client';

import { useEffect, useState } from 'react';

export default function MountainSunsetBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div style={{ position: 'fixed', inset: 0, backgroundColor: '#0f121d', zIndex: 0 }} />;

  // Generate stars in the upper sky
  const stars = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    cx: Math.random() * 800,
    cy: Math.random() * 200,
    r: Math.random() * 1.2 + 0.4,
    delay: `${Math.random() * 5}s`,
    duration: `${Math.random() * 3 + 2}s`,
  }));

  // Soft falling snow/mist particles
  const snowParticles = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 12}s`,
    duration: `${Math.random() * 10 + 8}s`,
    scale: Math.random() * 0.5 + 0.3,
  }));

  return (
    <div className="mountain-bg-container">
      <style jsx global>{`
        .mountain-bg-container {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
          background-color: #0f121d;
        }

        .mountain-svg {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Stars Twinkle */
        @keyframes starTwinkle {
          0%, 100% { opacity: 0.15; transform: scale(0.8); }
          50% { opacity: 0.95; transform: scale(1.2); }
        }
        .m-star {
          animation: starTwinkle infinite ease-in-out;
          transform-origin: center;
        }

        /* Drifting Clouds */
        @keyframes cloudDrift {
          0% { transform: translateX(-200px); }
          100% { transform: translateX(1000px); }
        }
        .m-cloud-slow {
          animation: cloudDrift 140s linear infinite;
        }
        .m-cloud-fast {
          animation: cloudDrift 90s linear infinite;
        }

        /* Gentle Snow/Mist Falling */
        @keyframes snowFall {
          0% {
            transform: translateY(-20px) translateX(0) rotate(0deg);
            opacity: 0;
          }
          15% { opacity: 0.6; }
          85% { opacity: 0.6; }
          100% {
            transform: translateY(105vh) translateX(60px) rotate(180deg);
            opacity: 0;
          }
        }
        .m-snow {
          position: absolute;
          top: -20px;
          width: 4px;
          height: 4px;
          background-color: #dce2ed;
          border-radius: 50%;
          animation: snowFall infinite linear;
          pointer-events: none;
          filter: blur(0.5px);
        }

        /* Soft center overlay to keep portfolio text readable */
        .mountain-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(15, 18, 29, 0.45) 0%, rgba(15, 18, 29, 0.88) 85%);
          z-index: 1;
        }
      `}</style>

      {/* SVG Mountain Sunset Landscape */}
      <svg className="mountain-svg" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          {/* Sunset sky gradient matching colors: pale blue -> dusky violet -> soft pink -> peach */}
          <linearGradient id="skyGrad" x1="400" y1="0" x2="400" y2="600" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1c2135" />
            <stop offset="35%" stopColor="#302d45" />
            <stop offset="60%" stopColor="#55445b" />
            <stop offset="85%" stopColor="#8d6477" />
            <stop offset="100%" stopColor="#d59785" />
          </linearGradient>

          {/* Sunset glow radial */}
          <radialGradient id="sunGlow" cx="400" cy="480" r="400" fx="400" fy="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e07a5f" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#e59a8f" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#1c2135" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sky Base */}
        <rect width="800" height="600" fill="url(#skyGrad)" />

        {/* Sun Glow */}
        <circle cx="400" cy="480" r="400" fill="url(#sunGlow)" />

        {/* Twinkling Stars */}
        {stars.map((star) => (
          <circle
            key={star.id}
            cx={star.cx}
            cy={star.cy}
            r={star.r}
            fill="#dce2ed"
            opacity="0.8"
            className="m-star"
            style={{
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}

        {/* Drifting Clouds */}
        <path d="M 50 140 Q 150 120 220 140 Q 290 120 350 140 Q 400 160 350 180 L 50 180 Z" fill="#4d3b5b" opacity="0.25" className="m-cloud-slow" />
        <path d="M 450 90 Q 520 70 590 90 Q 660 70 710 90 Q 750 115 710 130 L 450 130 Z" fill="#302d45" opacity="0.3" className="m-cloud-fast" />

        {/* --- MOUNTAIN LAYER 1 (Distant Silhouette) --- */}
        <path
          d="M 0 380 
             L 90 320 L 180 370 L 290 280 L 420 390 L 530 310 L 650 410 L 730 340 L 800 390 
             L 800 600 L 0 600 Z"
          fill="#2b3149"
          opacity="0.5"
        />

        {/* --- MOUNTAIN LAYER 2 (Mid-ground with Snow and Sunset Highlights) --- */}
        {/* Main Base */}
        <path
          d="M 0 450 
             L 120 340 L 210 390 L 350 290 L 480 430 L 590 320 L 710 420 L 800 350 
             L 800 600 L 0 600 Z"
          fill="#1b2033"
        />

        {/* Snow / Highlight Detail on Mid-ground Peaks */}
        {/* Peak 1 Highlight (Left slope of 120, 340) */}
        <path d="M 120 340 L 60 395 L 95 405 Z" fill="#9ec5e8" opacity="0.65" />
        {/* Peak 1 Sunset glow on edge */}
        <path d="M 120 340 L 135 355 L 125 365 L 115 350 Z" fill="#e07a5f" opacity="0.8" />

        {/* Peak 2 Highlight (Left slope of 350, 290) */}
        <path d="M 350 290 L 260 365 L 305 385 Z" fill="#dce2ed" opacity="0.75" />
        {/* Peak 2 Sunset Glow */}
        <path d="M 350 290 L 390 330 L 375 345 L 345 315 Z" fill="#e07a5f" opacity="0.85" />
        <path d="M 345 315 L 375 345 L 360 360 L 335 330 Z" fill="#e59a8f" opacity="0.75" />

        {/* Peak 3 Highlight (Left slope of 590, 320) */}
        <path d="M 590 320 L 520 380 L 555 390 Z" fill="#9ec5e8" opacity="0.6" />
        {/* Peak 3 Sunset Glow */}
        <path d="M 590 320 L 630 360 L 615 375 Z" fill="#e07a5f" opacity="0.8" />

        {/* Peak 4 Highlight (Left slope of 800, 350) */}
        <path d="M 800 350 L 740 400 L 775 410 Z" fill="#dce2ed" opacity="0.65" />
        <path d="M 800 350 L 800 375 L 785 365 Z" fill="#e07a5f" opacity="0.7" />


        {/* --- MOUNTAIN LAYER 3 (Foreground Dark Silhouette) --- */}
        <path
          d="M 0 520 
             L 160 450 L 310 510 L 490 420 L 640 500 L 780 440 L 800 450 
             L 800 600 L 0 600 Z"
          fill="#0f121d"
        />

        {/* Foreground Peak Highlights (very subtle) */}
        <path d="M 490 420 L 430 465 L 460 480 Z" fill="#232a3f" opacity="0.8" />
        <path d="M 490 420 L 515 440 L 505 450 Z" fill="#e59a8f" opacity="0.4" />
      </svg>

      {/* Vignette Overlay */}
      <div className="mountain-overlay" />

      {/* Falling snow particles */}
      {snowParticles.map((particle) => (
        <div
          key={particle.id}
          className="m-snow"
          style={{
            left: particle.left,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
            transform: `scale(${particle.scale})`,
          }}
        />
      ))}
    </div>
  );
}
