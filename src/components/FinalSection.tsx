'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function FinalSection() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <section
      id="final"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Medal Photo - Netflix hero style */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.5 }}
          className="relative mb-20"
        >
          <div className="relative w-full h-[500px] rounded-md overflow-hidden shadow-2xl">
            <Image
              src="/images/image1.jpeg"
              alt="Top 100 India Medal - Full Circle"
              fill
              className="object-contain"
            />
          </div>
          <div className="absolute -inset-4 bg-gradient-radial from-warmGold/20 to-transparent blur-3xl -z-10"></div>
        </motion.div>

        {/* Main Closing Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center space-y-12 mb-20"
        >
          <div className="glass rounded-lg p-12 border border-warmGold/20">
            <p className="font-cormorant text-2xl md:text-4xl text-softIvory italic leading-relaxed">
              She didn't just earn a seat at IIM.
              <br />
              <span className="gold-gradient font-bold not-italic">
                She earned the right to walk in knowing exactly what it cost her.
              </span>
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1 }}
            className="space-y-8"
          >
            <p className="font-cormorant text-3xl md:text-5xl text-softIvory italic">
              This is not the end.
              <br />
              It is merely the next chapter.
            </p>

            <div className="section-divider my-8"></div>

            <p className="font-playfair text-4xl md:text-6xl font-bold gold-gradient">
              The best is yet to come.
            </p>
          </motion.div>
        </motion.div>

        {/* Sunflower Pride Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-center mb-16"
        >
          <div className="inline-block glass rounded-full px-12 py-6 border-2 border-warmGold/30">
            <p className="font-cormorant text-3xl md:text-4xl text-warmGold flex items-center gap-4">
              <span className="text-5xl">🌻</span>
              <span className="italic">Proud of You</span>
            </p>
          </div>
        </motion.div>

        {/* Personal Message from Admirer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 2.2 }}
          className="mt-24 mb-16"
        >
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Decorative quote mark */}
              <div className="absolute -top-8 -left-4 text-8xl text-warmGold/20 font-cormorant">"</div>
              
              <div className="glass rounded-lg p-12 border border-warmGold/30 relative">
                <p className="font-cormorant text-2xl md:text-3xl text-softIvory/90 italic leading-relaxed mb-8 text-center">
                  Watching you grow, achieve, and become who you are today has been nothing short of inspiring.
                </p>
                
                <p className="font-inter text-lg text-softIvory/80 leading-relaxed mb-6">
                  Every late night you spent working when others were sleeping, every fear you conquered when it would have been easier to quit, every moment you chose growth over comfort—I saw it all. And I want you to know: it mattered. <span className="text-warmGold font-semibold">You matter.</span>
                </p>

                <p className="font-inter text-lg text-softIvory/80 leading-relaxed mb-6">
                  Your journey to IIM isn't just about getting into a prestigious institution. It's about the person you became along the way—resilient, graceful, determined, and endlessly capable. You didn't just earn your success; you <span className="text-warmGold font-semibold">became worthy</span> of it through every choice you made.
                </p>

                <p className="font-inter text-lg text-softIvory/80 leading-relaxed mb-6">
                  I've watched you turn doubts into determination, obstacles into opportunities, and dreams into reality. You've shown me that success isn't about luck or talent alone—it's about showing up, even on the days when you don't feel like it. It's about believing in yourself when no one else does.
                </p>

                <p className="font-inter text-lg text-softIvory/80 leading-relaxed mb-8">
                  This website is just a small tribute to your extraordinary journey. But the real story? That's still being written. And I cannot wait to see what you do next, because if there's one thing I know for certain, it's this: <span className="text-warmGold font-semibold">the best is yet to come.</span>
                </p>

                <div className="border-t border-warmGold/20 pt-8 mt-8">
                  <p className="font-playfair text-2xl md:text-3xl text-warmGold text-center mb-4">
                    From Someone Who Truly Admires You
                  </p>
                  <p className="font-cormorant text-xl text-softIvory/70 italic text-center">
                    Keep shining. Keep building. Keep becoming.
                  </p>
                </div>

                <div className="text-center mt-8">
                  <span className="text-5xl">🌻</span>
                </div>
              </div>

              {/* Decorative closing quote mark */}
              <div className="absolute -bottom-8 -right-4 text-8xl text-warmGold/20 font-cormorant">"</div>
            </div>

            {/* Golden glow effect */}
            <div className="absolute inset-0 bg-gradient-radial from-warmGold/10 to-transparent blur-3xl -z-10"></div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 2.5 }}
          className="text-center pt-12 border-t border-warmGold/20"
        >
          <p className="font-inter text-softIvory/60 text-lg italic">
            Designed with admiration, respect, and endless pride.
          </p>
          <p className="font-inter text-softIvory/40 text-sm mt-4">
            © {new Date().getFullYear()} • A Cinematic Tribute to an Extraordinary Journey
          </p>
        </motion.footer>
      </div>
    </section>
  );
}
