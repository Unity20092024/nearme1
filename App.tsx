
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

const App: React.FC = () => {

  useEffect(() => {
    const once = true;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animate");
                if (once) observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2, rootMargin: "0px 0px -10% 0px" });

    document.querySelectorAll(".animate-on-scroll").forEach((el) => {
        observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);


  return (
    <>
      <div className="video-background-container fixed top-0 w-full h-screen -z-10 saturate-50 brightness-75 opacity-30" style={{ maskImage: 'linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)' }}>
        <video src="https://cdn.midjourney.com/video/95dabbe0-1065-4a9e-97e7-43d6ad3801b6/1.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover"></video>
      </div>

      <Header />
      <main>
        <Hero />
        <Features />
        <Testimonials />
        <Pricing />
        <Footer />
      </main>
    </>
  );
};

export default App;
