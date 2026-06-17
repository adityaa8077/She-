'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function TheIIMMoment() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const [showText, setShowText] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const timers = [
      setTimeout(() => setShowText(1), 1000),
      setTimeout(() => setShowText(2), 3000),
      setTimeout(() => setShowText(3), 5000),
    ];

    return () => timers.forEach(clearTimeout);
  }, [inView]);

  return (
    <section
      id="iim-moment"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-20 px-6 overflow-hidden"
    >
      {/* Animated golden light background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(255, 179, 71, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 80%, rgba(212, 175, 55, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 50%)',
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-0"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Portrait Photo - Netflix style */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.5 }}
            className="relative order-2 md:order-1"
          >
            <div className="relative w-full h-[600px] rounded-md overflow-hidden shadow-2xl">
              <Image
                src="/images/image4.jpeg"
                alt="Portrait"
                fill
                className="object-contain"
              />
            </div>

            {/* Glowing effect */}
            <motion.div
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -inset-8 bg-gradient-radial from-warmGold/30 to-transparent blur-3xl -z-10"
            />
          </motion.div>

          {/* Text Content */}
          <div className="space-y-12 order-1 md:order-2 text-center md:text-left">
            {/* "And then..." */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: showText >= 1 ? 1 : 0 }}
              transition={{ duration: 1.5 }}
              className="font-cormorant text-3xl md:text-5xl text-softIvory/80 italic"
            >
              And then...
            </motion.p>

            {/* "She got in." */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: showText >= 2 ? 1 : 0,
                y: showText >= 2 ? 0 : 20,
              }}
              transition={{ duration: 1.5 }}
              className="font-cormorant text-3xl md:text-4xl text-softIvory italic"
            >
              She got in.
            </motion.p>

            {/* "IIM" - Large animated text */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: showText >= 3 ? 1 : 0,
                scale: showText >= 3 ? 1 : 0.8,
              }}
              transition={{ duration: 1.5, type: 'spring', stiffness: 100 }}
              className="relative"
            >
              <h2 className="font-playfair text-7xl md:text-9xl font-bold gold-gradient leading-none">
                IIM
              </h2>

              {/* Subtle glow effect */}
              <motion.div
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 blur-2xl bg-gradient-to-r from-warmGold/30 to-amberHighlight/30 -z-10"
              />
            </motion.div>

            {/* Decorative element */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 6 }}
              className="h-1 bg-gradient-to-r from-warmGold via-amberHighlight to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
