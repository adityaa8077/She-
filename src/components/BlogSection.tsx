'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function BlogSection() {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const blogPosts = [
    {
      title: "The Beginning: When Dreams Were Just Whispers",
      content: "Every great journey starts with a single step into the unknown. For her, it wasn't about having all the answers—it was about asking the right questions. At IIPS, surrounded by uncertainty and possibility, she made a choice that would define everything: to not wait for permission, but to create her own path.",
      image: "/images/image1.jpeg",
      quote: "I didn't know where I was going, but I knew I couldn't stay where I was."
    },
    {
      title: "The Fire Within: Discovering Leadership",
      content: "Leadership isn't taught in classrooms alone. It's forged in late-night conversations, in moments of doubt conquered, in decisions made when no one is watching. She learned that leading isn't about being the loudest voice—it's about being the most authentic one. From organizing TEDx to speaking on stages that once seemed impossible, each step built the leader she was becoming.",
      image: "/images/image2.jpeg",
      quote: "Leadership is not a title. It's a commitment to growth, even when growth is uncomfortable."
    },
    {
      title: "The Hidden Battles: What Success Doesn't Show",
      content: "Behind every achievement card, every award, every applause, there were countless moments nobody saw. The 3 AM study sessions. The rejected proposals. The times she questioned if she was good enough. Success isn't a straight line—it's a constellation of failures, lessons, and relentless persistence. This is the story of the nights that built the days everyone celebrates.",
      image: "/images/image3.jpeg",
      quote: "They see the medals. They don't see the midnight doubts I had to defeat to earn them."
    },
    {
      title: "Building Platforms: From Listener to Voice",
      content: "She could have waited for opportunities. Instead, she created them. A podcast. A speaking platform. A space for voices that needed to be heard. In a world that tells you to wait your turn, she decided her turn was now. Not because she had all the answers, but because she had the courage to ask the questions.",
      image: "/images/image5.jpeg",
      quote: "Don't wait for a platform. Build one. Your voice matters more than your credentials."
    },
    {
      title: "The IIM Moment: When Preparation Meets Destiny",
      content: "IIM wasn't just an acceptance letter. It was validation of every sacrifice, every late night, every time she chose growth over comfort. It was proof that the universe rewards those who bet on themselves even when the odds seem impossible. But more than the institution, it was a mirror reflecting back the person she had become—someone who earned her seat not through luck, but through unwavering determination.",
      image: "/images/image4.jpeg",
      quote: "I didn't just get into IIM. I became the person who deserved to be there."
    },
    {
      title: "The Next Chapter: When the Best is Yet to Come",
      content: "This isn't an ending. It's an intermission. Everything up until now was preparation—building character, testing resilience, shaping vision. The awards, the achievements, the accolades—they're not the destination. They're proof of concept. Proof that when you combine talent with tenacity, when you marry dreams with discipline, magic happens. And the most beautiful part? The story is just beginning.",
      image: "/images/image1.jpeg",
      quote: "This is not my peak. This is my foundation. The best is yet to come."
    }
  ];

  return (
    <section
      id="blog"
      ref={ref}
      className="relative min-h-screen py-20 px-6 bg-gradient-to-b from-deepBlack via-netflixBlack to-deepBlack"
    >
      <div className="max-w-6xl mx-auto">
        {/* Blog Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="font-playfair text-5xl md:text-7xl font-bold mb-6 gold-gradient">
            The Untold Story
          </h2>
          <p className="font-cormorant text-2xl md:text-3xl text-softIvory/80 italic max-w-3xl mx-auto">
            Behind every milestone is a story of courage, struggle, and transformation.
            <br />
            This is that story.
          </p>
        </motion.div>

        {/* Blog Posts */}
        <div className="space-y-24">
          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'md:grid-flow-dense' : ''
              }`}
            >
              {/* Image */}
              <div className={`relative ${index % 2 === 1 ? 'md:col-start-2' : ''}`}>
                <div className="relative w-full h-[400px] rounded-md overflow-hidden shadow-2xl">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="absolute -inset-2 bg-warmGold/5 blur-2xl -z-10 rounded-md"></div>
              </div>

              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-playfair text-4xl font-bold text-warmGold">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-warmGold to-transparent"></div>
                </div>

                <h3 className="font-playfair text-3xl md:text-4xl font-bold text-softIvory leading-tight">
                  {post.title}
                </h3>

                <p className="font-inter text-lg text-softIvory/80 leading-relaxed">
                  {post.content}
                </p>

                <div className="border-l-4 border-warmGold pl-6 py-4 bg-warmGold/5 rounded-r-lg">
                  <p className="font-cormorant text-xl md:text-2xl text-warmGold italic">
                    "{post.quote}"
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Final Reflection */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="mt-32 text-center"
        >
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="h-px bg-gradient-to-r from-transparent via-warmGold to-transparent"></div>
            
            <h3 className="font-playfair text-4xl md:text-5xl font-bold gold-gradient">
              A Legacy in the Making
            </h3>
            
            <p className="font-inter text-xl text-softIvory/80 leading-relaxed">
              Years from now, when people ask about this journey, they'll talk about the achievements.
              But those who truly understand will talk about the character it built, the resilience it
              demanded, and the person it created. Success isn't about the destination—it's about who
              you become along the way.
            </p>

            <p className="font-cormorant text-2xl md:text-3xl text-warmGold italic">
              And she? She's just getting started.
            </p>

            <div className="pt-8 pb-4">
              <span className="text-6xl">🌻</span>
            </div>

            {/* Personal note */}
            <div className="mt-12 pt-8 border-t border-warmGold/20">
              <p className="font-cormorant text-xl md:text-2xl text-softIvory/70 italic">
                Every word written here comes from a place of genuine admiration.
                <br />
                Your journey inspires. Your resilience amazes. Your future excites.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
