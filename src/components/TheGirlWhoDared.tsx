'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function TheGirlWhoDared() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <section
      id="the-girl-who-dared"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-20 px-6 bg-gradient-to-b from-netflixBlack to-deepBlack"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Image - Netflix style with contained aspect */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative w-full h-[600px] rounded-md overflow-hidden shadow-2xl">
            <Image
              src="/images/image1.jpeg"
              alt="Top 100 India Medal Achievement"
              fill
              className="object-contain"
              priority
            />
          </div>
          
          {/* Netflix-style shadow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-warmGold/10 to-transparent blur-3xl -z-10"></div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="space-y-8"
        >
          <h2 className="font-playfair text-4xl md:text-6xl font-bold gold-gradient">
            THE GIRL WHO DARED TO DREAM
          </h2>

          <p className="font-inter text-xl md:text-2xl text-softIvory/90 leading-relaxed">
            Three years.
            <br />
            One campus.
            <br />
            A thousand quiet battles.
          </p>

          {/* Cinematic quote card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="glass rounded-lg p-8 cinematic-quote border-l-4 border-warmGold"
          >
            <p className="font-cormorant text-2xl md:text-3xl text-softIvory italic leading-relaxed">
              She didn't know exactly where she was going.
              <br />
              She only knew she wouldn't leave without becoming someone.
            </p>
          </motion.div>

          {/* Decorative line */}
          <div className="section-divider"></div>
        </motion.div>
      </div>
    </section>
  );
}
