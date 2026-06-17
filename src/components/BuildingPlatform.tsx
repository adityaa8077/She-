'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function BuildingPlatform() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <section
      id="building-platform"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-20 px-6 bg-gradient-to-b from-deepBlack via-warmGold/5 to-deepBlack"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="font-playfair text-4xl md:text-6xl font-bold text-center mb-20 gold-gradient"
        >
          BUILDING HER OWN PLATFORM
        </motion.h2>

        {/* Split Screen Layout - Netflix style */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Behind the Scenes */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative group"
          >
            <div className="relative w-full h-[450px] rounded-md overflow-hidden shadow-2xl">
              <Image
                src="/images/image5.jpeg"
                alt="Podcast Behind the Scenes"
                fill
                className="object-contain"
              />
            </div>

            {/* Label */}
            <div className="absolute bottom-4 left-4 right-4 glass rounded-lg p-4 bg-deepBlack/80 backdrop-blur-md">
              <p className="font-inter text-sm text-warmGold font-semibold">BEHIND THE SCENES</p>
            </div>
          </motion.div>

          {/* Right: Interview Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative group"
          >
            <div className="relative w-full h-[450px] rounded-md overflow-hidden shadow-2xl">
              <Image
                src="/images/image1.jpeg"
                alt="Podcast Interview"
                fill
                className="object-contain"
              />
            </div>

            {/* Label */}
            <div className="absolute bottom-4 left-4 right-4 glass rounded-lg p-4 bg-deepBlack/80 backdrop-blur-md">
              <p className="font-inter text-sm text-warmGold font-semibold">IN ACTION</p>
            </div>
          </motion.div>
        </div>

        {/* Animated Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="glass rounded-lg p-12 max-w-4xl mx-auto border border-warmGold/20">
            <p className="font-cormorant text-3xl md:text-5xl text-softIvory italic leading-relaxed">
              She didn't wait to be given a platform.
              <br />
              <span className="gold-gradient font-bold not-italic">She built one.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
