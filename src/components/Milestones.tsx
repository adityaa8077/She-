'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function Milestones() {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const achievements = [
    {
      emoji: '🏆',
      title: 'Top 100 India',
      description: 'National Recognition',
      gradient: 'from-warmGold to-amberHighlight',
    },
    {
      emoji: '🎤',
      title: 'TEDxDAVV',
      description: 'Speaker & Organizer',
      gradient: 'from-amberHighlight to-warmGold',
    },
    {
      emoji: '🏛️',
      title: 'IIT Delhi',
      description: 'Academic Excellence',
      gradient: 'from-warmGold to-amberHighlight',
    },
    {
      emoji: '🎓',
      title: 'IIM',
      description: 'The Pinnacle',
      gradient: 'from-amberHighlight to-warmGold',
    },
  ];

  return (
    <section
      id="milestones"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="font-playfair text-4xl md:text-6xl font-bold mb-6">
            <span className="gold-gradient">THE MILESTONES</span>
          </h2>
          <p className="font-cormorant text-2xl text-softIvory/70 italic">
            Every step was earned. Every moment was deserved.
          </p>
        </motion.div>

        {/* IIT Delhi Background Image - Netflix hero style */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2 }}
          className="relative mb-20 rounded-md overflow-hidden shadow-2xl"
        >
          <div className="relative w-full h-[400px]">
            <Image
              src="/images/image2.jpeg"
              alt="IIT Delhi"
              fill
              className="object-contain"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-deepBlack/90 via-deepBlack/30 to-transparent"></div>
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.2 + index * 0.2,
                type: 'spring',
                stiffness: 100,
              }}
              className="relative group"
            >
              <div className="glass rounded-xl p-8 luxury-card border border-warmGold/20 hover:border-warmGold/50 transition-all duration-300 h-full flex flex-col items-center text-center">
                {/* Emoji Icon */}
                <div className="text-7xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {achievement.emoji}
                </div>

                {/* Title */}
                <h3 className={`font-playfair text-2xl font-bold mb-3 bg-gradient-to-r ${achievement.gradient} bg-clip-text text-transparent`}>
                  {achievement.title}
                </h3>

                {/* Description */}
                <p className="font-inter text-softIvory/70">
                  {achievement.description}
                </p>

                {/* Animated border glow */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${achievement.gradient} opacity-20 blur-xl`}></div>
                </div>
              </div>

              {/* Number indicator */}
              <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-warmGold to-amberHighlight flex items-center justify-center font-playfair font-bold text-deepBlack text-xl shadow-lg">
                {index + 1}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20 text-center"
        >
          <p className="font-cormorant text-xl md:text-2xl text-softIvory/60 italic">
            These aren't just achievements.
            <br />
            They're proof of what happens when potential meets persistence.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
