import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'The Vision',
    description: 'We begin by understanding your wildest dreams and translating them into a cohesive, cinematic concept.',
  },
  {
    number: '02',
    title: 'Curation',
    description: 'Sourcing the finest venues, world-class entertainment, and Michelin-star culinary experiences.',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Our architects of atmosphere create custom stage designs, lighting plots, and floral masterworks.',
  },
  {
    number: '04',
    title: 'Execution',
    description: 'Flawless, invisible orchestration on the day of the event. You are a guest at your own masterpiece.',
  },
];

export default function ExperienceTimeline() {
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const stepsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Line drawing animation
      gsap.fromTo(lineRef.current,
        { height: '0%' },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 50%',
            end: 'bottom 80%',
            scrub: true,
          }
        }
      );

      // Staggered fade in for steps
      stepsRef.current.forEach((step, i) => {
        gsap.fromTo(step,
          { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 75%',
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-32 px-6 md:px-12 bg-secondary relative overflow-hidden" ref={containerRef}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-24">
          <p className="text-accent-gold tracking-[0.3em] text-sm font-light uppercase mb-4">
            The Process
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-light text-text-light">
            HOW WE CREATE MAGIC
          </h2>
        </div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-charcoal -translate-x-1/2" />
          <div 
            ref={lineRef}
            className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-accent-gold -translate-x-1/2 shadow-[0_0_15px_rgba(212,175,55,0.5)]" 
          />

          <div className="flex flex-col gap-16 md:gap-32">
            {steps.map((step, index) => (
              <div 
                key={step.number}
                ref={el => stepsRef.current[index] = el}
                className={`flex flex-col md:flex-row relative z-10 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Number node */}
                <div className="absolute left-4 md:left-1/2 top-0 -translate-x-1/2 -translate-y-2 w-12 h-12 rounded-full bg-primary border border-accent-gold flex items-center justify-center text-accent-gold font-display text-sm z-20">
                  {step.number}
                </div>

                {/* Content */}
                <div className={`pl-16 md:pl-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                  <div className="glass-panel p-8 rounded-xl hover:border-accent-gold/50 transition-colors duration-300">
                    <h3 className="text-2xl font-display font-light text-text-light mb-4">{step.title}</h3>
                    <p className="text-text-muted font-light leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
