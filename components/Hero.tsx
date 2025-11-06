
import React from 'react';
import AnimatedButton from './AnimatedButton';
import { SparklesIcon } from './Icons';

const Hero: React.FC = () => {
  return (
    <section className="relative z-10 pt-24 pb-8">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-8 md:px-6 md:pt-16">
        <div className="max-w-3xl text-center mx-auto">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 animate-fadeSlideIn">
            <SparklesIcon className="h-4 w-4 text-sky-400" />
            NEW: EXPORT 1000+ LEADS IN CSV/JSON
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-light tracking-tight animate-fadeSlideIn-delay-200">
            Scrape Thousands of Local Business Leads in One Click
          </h1>
          <p className="mt-5 text-base md:text-lg text-slate-300 animate-fadeSlideIn-delay-400">
            GeoScraper is a powerful tool for developers and marketers building 'near me' directories. Gather local business data from 50+ states/cities instantly.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row mt-8 items-center justify-center animate-fadeSlideIn-delay-600">
            <AnimatedButton>
              Start Scraping Now
            </AnimatedButton>
            <button className="group relative inline-flex items-center justify-center min-w-[120px] cursor-pointer rounded-xl px-[17px] py-[12px] text-white/70 tracking-tight font-medium transition-all duration-1000 hover:-translate-y-[3px] hover:scale-110 hover:text-white" style={{ boxShadow: 'rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset', background: 'radial-gradient(at center bottom, rgb(71, 81, 92) 0%, rgb(0, 0, 0) 100%)' }}>
              <span className="relative z-10">Watch demo</span>
              <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-[1px] w-[70%] -translate-x-1/2 opacity-20 transition-all duration-1000 group-hover:opacity-80" style={{ background: 'linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,1) 50%,rgba(255,255,255,0) 100%)' }}></span>
            </button>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3 text-sm text-slate-400 animate-fadeSlideIn-delay-600">
            <div className="flex -space-x-2">
              <img className="h-6 w-6 rounded-full ring-2 ring-black/60 object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=320&q=80" alt="User" />
              <img className="h-6 w-6 rounded-full ring-2 ring-black/60 object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&q=80" alt="User" />
              <img className="h-6 w-6 rounded-full ring-2 ring-black/60 object-cover" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=320&q=80" alt="User" />
            </div>
            <span>Trusted by developers at top agencies</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
