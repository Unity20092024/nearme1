
import React from 'react';
import AnimatedButton from './AnimatedButton';
import { StarIcon, TrendingUpIcon, MobileIcon, PaletteIcon, CodeIcon } from './Icons';

const testimonialsData = [
  {
    name: "Alex Johnson",
    title: "Lead Dev, MarketBoost API",
    rating: 5,
    quote: "GeoScraper is a game-changer for our lead generation directory. The bulk scraping feature saved us hundreds of development hours. The data is accurate and fresh.",
    badge: { text: "+300% ROI", Icon: TrendingUpIcon, color: "emerald" },
    category: "API Integration"
  },
  {
    name: "Samantha Lee",
    title: "Founder, LocalizeMe",
    rating: 5,
    quote: "The creative development process was seamless. GeoScraper understood our technical requirements and delivered a solution that exceeded our expectations for building our 'near me' app.",
    badge: { text: "Mobile App", Icon: MobileIcon, color: "blue" },
    category: "Development"
  },
  {
    name: "Mike Chen",
    title: "Marketing Director, Findr",
    rating: 5,
    quote: "Outstanding data quality and coverage. The ability to pull thousands of results in minutes has been invaluable for our market research and outreach campaigns.",
    badge: { text: "Brand Growth", Icon: PaletteIcon, color: "purple" },
    category: "Marketing Data"
  },
  {
    name: "David Park",
    title: "Founder, StartupLab",
    rating: 5,
    quote: "Fast turnaround, professional documentation, and exceptional results. The full-stack solution helped us launch on time and under budget.",
    badge: { text: "Full-Stack", Icon: CodeIcon, color: "orange" },
    category: "Development"
  }
];

const TestimonialCard: React.FC<typeof testimonialsData[0]> = ({ name, title, rating, quote, badge, category }) => (
  <article className="sm:p-8 bg-gradient-to-br from-zinc-900/90 via-zinc-900/50 to-zinc-800/20 border-zinc-800/60 border rounded-3xl pt-6 px-6 pb-6 flex-shrink-0 hover-lift border-gradient">
    <div className="flex items-start gap-4">
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-medium text-zinc-100 tracking-tight">{name}</div>
            <div className="text-xs text-zinc-400 mt-0.5">{title}</div>
          </div>
        </div>
        <div className="h-px bg-white/10 my-4"></div>
        <div className="flex items-center gap-2 text-sm text-zinc-300">
          <span className="text-zinc-200">{rating.toFixed(1)}</span>
          <div className="flex text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} className="w-4 h-4 fill-current" />)}
          </div>
        </div>
        <p className="mt-3 text-sm sm:text-base text-zinc-300">{quote}</p>
        <div className="mt-4 flex items-center gap-2">
          <span className={`inline-flex items-center gap-1 text-xs text-${badge.color}-400 bg-${badge.color}-400/10 px-2 py-1 rounded-full`}>
            <badge.Icon className="w-3.5 h-3.5" />
            {badge.text}
          </span>
          <span className="text-xs text-zinc-500">{category}</span>
        </div>
      </div>
    </div>
  </article>
);


const Testimonials: React.FC = () => {
    const duplicatedTestimonials = [...testimonialsData, ...testimonialsData];

    return (
        <section className="z-10 sm:p-8 bg-zinc-950/60 w-full max-w-7xl border-white/10 border rounded-3xl mt-24 mx-auto pt-6 px-6 pb-6 relative backdrop-blur border-gradient [animation:fadeSlideIn_0.8s_ease-out_0.2s_both] animate-on-scroll" id="testimonials">
            <div className="flex gap-6 sm:px-0 pr-1 pl-1 items-center">
                <span className="inline-flex items-center gap-2 text-sm">
                    <span className="text-4xl font-medium text-zinc-100 tracking-tight">Testimonials</span>
                </span>
                <span aria-hidden="true" role="separator" className="w-px bg-white/10 h-10"></span>
                <span className="text-sm text-zinc-400">what developers are saying</span>
            </div>
            <div className="h-px bg-white/10 mt-4"></div>

            <div className="relative sm:mt-8 mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
                    <div className="lg:col-span-6">
                        <h3 className="text-4xl font-medium text-zinc-100 tracking-tight">Built for Developers, By Developers</h3>
                        <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-[48ch]">
                            Our powerful and reliable scraping tool helps developers build data-rich applications faster than ever.
                        </p>

                        <div className="mt-6 grid grid-cols-3 gap-3">
                            <div className="sm:p-6 hover-lift bg-zinc-900/60 border-white/10 border rounded-2xl pt-5 px-5 pb-5 border-gradient">
                                <div className="text-2xl sm:text-3xl font-medium text-white tracking-tight">1M+</div>
                                <div className="text-xs text-zinc-400 mt-1">Leads Scraped</div>
                            </div>
                            <div className="rounded-2xl bg-zinc-900/60 border border-white/10 p-5 sm:p-6 hover-lift border-gradient">
                                <div className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">99.9%</div>
                                <div className="text-xs text-zinc-400 mt-1">Uptime</div>
                            </div>
                            <div className="rounded-2xl bg-zinc-900/60 border border-white/10 p-5 sm:p-6 hover-lift border-gradient">
                                <div className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">4.9/5</div>
                                <div className="text-xs text-zinc-400 mt-1">Developer Rating</div>
                            </div>
                        </div>

                        <div className="h-px bg-white/10 mt-6"></div>

                        <div className="flex gap-4 mt-5 items-center flex-wrap">
                            <AnimatedButton className="mt-4">
                                Read API Docs
                            </AnimatedButton>
                            <a href="#pricing" className="mt-4 inline-flex items-center justify-center rounded-lg bg-white/10 px-4 py-2.5 text-sm text-white hover:bg-white/20 transition">
                                View Pricing
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-6 relative overflow-hidden h-[600px] rounded-3xl">
                        <div className="testimonial-scroll-container flex flex-col gap-6">
                           {duplicatedTestimonials.map((testimonial, index) => <TestimonialCard key={index} {...testimonial} />)}
                        </div>
                        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-zinc-950/60 via-zinc-950/80 to-transparent pointer-events-none z-10"></div>
                        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-zinc-950/60 via-zinc-950/80 to-transparent pointer-events-none z-10"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
