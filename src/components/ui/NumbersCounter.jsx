'use client'
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

const NumbersCounter = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    years: 0,
    customers: 0,
    emergency: 0,
    satisfaction: 0
  });
  const sectionRef = useRef(null);

  const targetNumbers = {
    years: 20,
    customers: 2000,
    emergency: 24,
    satisfaction: 100
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const animateCount = (key, target, duration = 2000) => {
      const startTime = Date.now();
      const startValue = 0;

      const updateCount = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out animation
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(startValue + (target - startValue) * easeProgress);

        setCounts(prev => ({ ...prev, [key]: currentValue }));

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        }
      };

      requestAnimationFrame(updateCount);
    };

    // Start animations with slight delays for staggered effect
    setTimeout(() => animateCount('years', targetNumbers.years, 1500), 100);
    setTimeout(() => animateCount('customers', targetNumbers.customers, 2000), 200);
    setTimeout(() => animateCount('emergency', targetNumbers.emergency, 1200), 300);
    setTimeout(() => animateCount('satisfaction', targetNumbers.satisfaction, 1800), 400);
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="relative py-16 overflow-hidden text-white">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image 
          src="/images/redesign/tech-kitchen-sink.webp"
          alt="Professional plumbing installation"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
      {/* Blue Overlay with 85% opacity */}
      <div className="absolute inset-0 bg-navy-deep/90"></div>
      <div aria-hidden="true" className="wrap-stripes absolute -right-24 top-0 h-full w-72 opacity-10" />
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="eyebrow eyebrow-light">Our track record</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">M. Meyers Plumbing by the Numbers</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
          <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
            <div className="font-display text-4xl md:text-5xl font-black mb-2">
              {counts.years}{targetNumbers.years > counts.years ? '+' : '+'}
            </div>
            <div className="text-xs font-bold uppercase tracking-[0.15em] text-brand-light">Years in Business</div>
          </div>
          <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
            <div className="font-display text-4xl md:text-5xl font-black mb-2">
              {counts.customers.toLocaleString()}{targetNumbers.customers > counts.customers ? '' : '+'}
            </div>
            <div className="text-xs font-bold uppercase tracking-[0.15em] text-brand-light">Happy Customers</div>
          </div>
          <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
            <div className="font-display text-4xl md:text-5xl font-black mb-2">
              {counts.emergency}/7
            </div>
            <div className="text-xs font-bold uppercase tracking-[0.15em] text-brand-light">Emergency Service</div>
          </div>
          <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
            <div className="font-display text-4xl md:text-5xl font-black mb-2">
              {counts.satisfaction}%
            </div>
            <div className="text-xs font-bold uppercase tracking-[0.15em] text-brand-light">Satisfaction Guaranteed</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NumbersCounter;