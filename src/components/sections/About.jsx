import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split text for animation
      const text = textRef.current;
      const words = text.innerText.split(' ');
      text.innerHTML = '';
      words.forEach((word) => {
        const span = document.createElement('span');
        span.innerText = word + ' ';
        span.style.opacity = '0.1';
        span.style.display = 'inline-block';
        text.appendChild(span);
      });

      // Text reveal on scroll
      gsap.to(text.children, {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom 50%',
          scrub: true,
        },
      });

      // Image Parallax
      gsap.fromTo(
        imageRef.current,
        { y: 100 },
        {
          y: -100,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6 md:px-12 bg-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left: Text Content */}
        <div className="relative z-10">
          <p className="text-accent-gold tracking-[0.3em] text-sm font-light uppercase mb-6">
            The Aura Philosophy
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-light text-text-light mb-8 leading-tight">
            We don't just plan events. We craft cinematic narratives.
          </h2>
          <p 
            ref={textRef}
            className="text-lg md:text-2xl text-text-muted font-light leading-relaxed max-w-xl"
          >
            Aura is a premier luxury event design house. We specialize in transforming extraordinary visions into tangible, breathtaking realities. Every detail is curated with uncompromising precision, ensuring an experience that transcends the ordinary.
          </p>
        </div>

        {/* Right: Floating Image */}
        <div className="relative h-[60vh] md:h-[80vh] w-full rounded-2xl overflow-hidden glass-panel p-4">
          <div 
            ref={imageRef}
            className="w-full h-[120%] absolute top-[-10%] left-0 bg-cover bg-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop)' }}
          />
        </div>

      </div>

      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-accent-gold/5 blur-[150px] rounded-full pointer-events-none" />
    </section>
  );
}
