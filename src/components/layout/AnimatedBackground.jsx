
'use client'
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

export default function AnimatedLayout({ children }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Modern bubble artifacts
    const bubbles = [];
    const numBubbles = 12;

    for (let i = 0; i < numBubbles; i++) {
      bubbles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 150 + 80,
        opacity: Math.random() * 0.03 + 0.01,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        hue: Math.random() * 60 + 180, // Blue to cyan range
      });
    }

    // GSAP animation for morphing effect
    bubbles.forEach((bubble, index) => {
      gsap.to(bubble, {
        radius: bubble.radius * 1.4,
        opacity: bubble.opacity * 1.5,
        duration: 4 + Math.random() * 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.3,
      });
    });

    // Animation loop
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      bubbles.forEach((bubble) => {
        // Update position
        bubble.x += bubble.speedX;
        bubble.y += bubble.speedY;

        // Wrap around edges for seamless effect
        if (bubble.x < -bubble.radius) bubble.x = canvas.width + bubble.radius;
        if (bubble.x > canvas.width + bubble.radius) bubble.x = -bubble.radius;
        if (bubble.y < -bubble.radius) bubble.y = canvas.height + bubble.radius;
        if (bubble.y > canvas.height + bubble.radius) bubble.y = -bubble.radius;

        // Draw bubble with subtle gradient
        const gradient = ctx.createRadialGradient(
          bubble.x,
          bubble.y,
          0,
          bubble.x,
          bubble.y,
          bubble.radius
        );
        
        gradient.addColorStop(0, `hsla(${bubble.hue}, 70%, 85%, ${bubble.opacity})`);
        gradient.addColorStop(0.5, `hsla(${bubble.hue}, 60%, 90%, ${bubble.opacity * 0.6})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }
    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden bg-white">
      {/* Animated Canvas Background */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full -z-10"
      />

      {/* Subtle noise texture overlay */}
      <div 
        className="fixed inset-0 -z-10 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Floating glass artifacts with Framer Motion */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => {
          const size = Math.random() * 300 + 150;
          const blur = Math.random() * 60 + 40;
          
          return (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: size,
                height: size,
                background: `radial-gradient(circle at 30% 30%, 
                  rgba(220, 230, 255, 0.08) 0%, 
                  rgba(200, 215, 255, 0.04) 50%, 
                  transparent 100%)`,
                filter: `blur(${blur}px)`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                transform: 'translate(-50%, -50%)',
              }}
              animate={{
                x: [0, Math.random() * 100 - 50, 0],
                y: [0, Math.random() * 100 - 50, 0],
                scale: [1, 1.1, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 20 + Math.random() * 10,
                repeat: Infinity,
                ease: 'linear',
                delay: Math.random() * 5,
              }}
            />
          );
        })}
      </div>

      {/* Geometric artifacts */}
      {[...Array(6)].map((_, i) => {
        const shapes = ['circle', 'rounded-xl', 'rounded-full'];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        const size = Math.random() * 80 + 40;
        
        return (
          <motion.div
            key={`geo-${i}`}
            className={`fixed ${shape} -z-10 pointer-events-none`}
            style={{
              width: size,
              height: size,
              border: '1px solid rgba(0, 0, 0, 0.02)',
              background: 'rgba(245, 248, 255, 0.3)',
              backdropFilter: 'blur(10px)',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 50 - 25],
              y: [0, Math.random() * 50 - 25],
              rotate: [0, 360],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 3,
            }}
          />
        );
      })}

      {/* Soft corner gradients */}
      <motion.div
        className="fixed top-0 right-0 w-[40vw] h-[40vh] rounded-full pointer-events-none -z-10"
        style={{
          background: 'radial-gradient(circle, rgba(240, 245, 255, 0.4) 0%, transparent 70%)',
          filter: 'blur(80px)',
          transform: 'translate(30%, -30%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="fixed bottom-0 left-0 w-[35vw] h-[35vh] rounded-full pointer-events-none -z-10"
        style={{
          background: 'radial-gradient(circle, rgba(235, 240, 255, 0.35) 0%, transparent 70%)',
          filter: 'blur(70px)',
          transform: 'translate(-30%, 30%)',
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      {/* Content wrapper with entrance animation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </div>
  );
}