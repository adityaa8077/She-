'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [currentLine, setCurrentLine] = useState(0);

  const lines = [
    "Some stories don't begin with talent.",
    "They begin with a decision.",
  ];

  useEffect(() => {
    if (currentLine < lines.length - 1) {
      const timer = setTimeout(() => {
        setCurrentLine(currentLine + 1);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentLine]);

  const scrollToContent = () => {
    const element = document.getElementById('the-girl-who-dared');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-netflixBlack via-deepBlack to-netflixBlack"></div>

      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Opening lines */}
        <div className="mb-16 min-h-[120px]">
          {lines.map((line, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: currentLine >= index ? 1 : 0,
                y: currentLine >= index ? 0 : 20,
              }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="font-cormorant text-3xl md:text-5xl text-softIvory/90 mb-4 italic"
            >
              {line}
            </motion.p>
          ))}
        </div>

        {/* Main title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: currentLine >= lines.length - 1 ? 1 : 0, scale: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
        >
          <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="block gold-gradient">SHE DIDN'T WAIT</span>
            <span className="block gold-gradient">FOR THE WORLD —</span>
            <span className="block text-softIvory">SHE BUILT HER OWN</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="font-cormorant text-2xl md:text-3xl text-warmGold/80 mb-12 italic"
          >
            A journey from dreams to IIM
          </motion.p>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 1 }}
            onClick={scrollToContent}
            className="group relative px-12 py-4 font-inter text-lg font-semibold text-deepBlack bg-warmGold hover:bg-amberHighlight transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Begin the Story</span>
            <div className="absolute inset-0 bg-gradient-to-r from-amberHighlight to-warmGold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </motion.button>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4, duration: 1 }}
            className="mt-20"
          >
            <div className="w-[1px] h-16 bg-gradient-to-b from-warmGold to-transparent mx-auto animate-pulse"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
