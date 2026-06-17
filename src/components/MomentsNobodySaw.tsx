'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import Image from 'next/image';

export default function MomentsNobodySaw() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const [musicPlaying, setMusicPlaying] = useState(false);

  const hiddenMoments = [
    { text: 'Late nights', icon: '🌙' },
    { text: 'Self doubt', icon: '💭' },
    { text: 'Sacrifices', icon: '🕯️' },
    { text: 'Persistence', icon: '💪' },
  ];

  return (
    <section
      id="moments-nobody-saw"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-20 px-6 bg-gradient-to-b from-deepBlack via-deepBlack/95 to-deepBlack"
    >
      <div className="max-w-7xl mx-auto">
        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1.5 }}
          className="text-center mb-20"
        >
          <h2 className="font-playfair text-4xl md:text-6xl font-bold mb-8">
            <span className="gold-gradient">THE MOMENTS</span>
            <br />
            <span className="text-softIvory">NOBODY SAW</span>
          </h2>

          <p className="font-inter text-xl md:text-2xl text-softIvory/80 max-w-2xl mx-auto leading-relaxed">
            People see achievements.
            <br />
            They don't see:
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Cultural Event Photo - Netflix style */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative order-2 md:order-1"
          >
            <div className="relative w-full h-[500px] rounded-md overflow-hidden shadow-2xl">
              <Image
                src="/images/image3.jpeg"
                alt="Cultural Event Performance"
                fill
                className="object-contain"
              />
            </div>
            <div className="absolute -inset-4 bg-warmGold/10 blur-3xl -z-10"></div>
          </motion.div>

          {/* Hidden Moments Grid */}
          <div className="grid grid-cols-2 gap-6 order-1 md:order-2">
            {hiddenMoments.map((moment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.5 + index * 0.15 }}
                className="glass rounded-lg p-8 text-center luxury-card border border-warmGold/10 hover:border-warmGold/30"
              >
                <div className="text-5xl mb-4">{moment.icon}</div>
                <p className="font-playfair text-xl text-softIvory font-semibold">
                  {moment.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Music Control Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-center"
        >
          <button
            onClick={() => setMusicPlaying(!musicPlaying)}
            className="glass rounded-full px-8 py-4 font-inter text-warmGold border border-warmGold/30 hover:bg-warmGold/10 transition-all duration-300 flex items-center gap-3 mx-auto"
          >
            <span className="text-2xl">{musicPlaying ? '⏸️' : '▶️'}</span>
            <span>Background Music</span>
          </button>
          <p className="text-softIvory/50 text-sm mt-4 font-inter">
            Optional: Add ambient music to enhance the experience
          </p>
        </motion.div>
      </div>
    </section>
  );
}
