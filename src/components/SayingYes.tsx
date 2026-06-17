'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function SayingYes() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const timelineItems = [
    { icon: '👑', label: 'Leadership', delay: 0.2 },
    { icon: '🎤', label: 'Public Speaking', delay: 0.4 },
    { icon: '🎭', label: 'Events', delay: 0.6 },
    { icon: '🏆', label: 'Competitions', delay: 0.8 },
  ];

  return (
    <section
      id="saying-yes"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-20 px-6 bg-deepBlack"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="font-playfair text-4xl md:text-6xl font-bold text-center mb-16 gold-gradient"
        >
          SAYING YES BEFORE SHE WAS READY
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Stage Event Photo - Netflix contained style */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="relative w-full h-[500px] rounded-md overflow-hidden shadow-2xl">
              <Image
                src="/images/image2.jpeg"
                alt="Speaking on Stage"
                fill
                className="object-contain"
              />
            </div>

            {/* Animated spotlight effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-warmGold/30 via-amberHighlight/30 to-warmGold/30 blur-3xl -z-10 animate-pulse"></div>
          </motion.div>

          {/* Timeline Cards */}
          <div className="space-y-6">
            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: item.delay }}
                className="glass rounded-lg p-6 luxury-card flex items-center space-x-4 border border-warmGold/20"
              >
                <div className="text-5xl">{item.icon}</div>
                <div>
                  <h3 className="font-playfair text-2xl text-warmGold font-semibold">
                    {item.label}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 text-center max-w-3xl mx-auto"
        >
          <div className="glass rounded-lg p-10 border-l-4 border-warmGold">
            <p className="font-cormorant text-3xl md:text-4xl text-softIvory italic leading-relaxed">
              The fear was real.
              <br />
              <span className="gold-gradient">The courage was stronger.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
