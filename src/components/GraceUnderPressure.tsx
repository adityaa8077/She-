'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function GraceUnderPressure() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Floating particles effect
  useEffect(() => {
    if (!inView) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: Array<{ x: number; y: number; size: number; speedY: number }> = [];

    for (let i = 0; i < 30; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speedY: Math.random() * 0.5 + 0.2,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        ctx.fillStyle = `rgba(212, 175, 55, ${Math.random() * 0.5 + 0.2})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        p.y -= p.speedY;
        if (p.y < 0) p.y = canvas.height;
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, [inView]);

  const words = ['GRIT.', 'GRACE.', 'GROWTH.'];

  return (
    <section
      id="grace-under-pressure"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-20 px-6 overflow-hidden"
    >
      {/* Floating particles canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ width: '100%', height: '100%' }}
      />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Large Typography */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          <h2 className="font-playfair text-3xl md:text-5xl mb-12 text-softIvory/80">
            GRACE UNDER PRESSURE
          </h2>

          {words.map((word, index) => (
            <motion.div
              key={word}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.2 }}
            >
              <h3 className="font-playfair text-6xl md:text-8xl font-bold gold-gradient leading-tight">
                {word}
              </h3>
            </motion.div>
          ))}

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1.2 }}
            className="font-cormorant text-2xl text-softIvory/70 italic mt-12"
          >
            Elegance in action. Strength in stillness.
          </motion.p>
        </motion.div>

        {/* Doorway Portrait Photo - Netflix style */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="relative"
        >
          <div className="relative w-full h-[650px] rounded-md overflow-hidden shadow-2xl">
            <Image
              src="/images/image4.jpeg"
              alt="Portrait"
              fill
              className="object-contain"
            />
          </div>

          {/* Netflix-style shadow */}
          <div className="absolute -inset-6 bg-gradient-radial from-warmGold/20 to-transparent blur-3xl -z-10"></div>
        </motion.div>
      </div>
    </section>
  );
}
