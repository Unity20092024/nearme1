
import React from 'react';
import AnimatedButton from './AnimatedButton';

const featuresTimeline = [
    {
        name: 'Bulk Scraping',
        description: 'Query multiple cities and states at once.',
        color: 'emerald',
    },
    {
        name: '50+ States Coverage',
        description: 'Access comprehensive data across the entire US.',
        color: 'indigo',
    },
    {
        name: 'Developer-Friendly API',
        description: 'Integrate results directly into your applications.',
        color: 'purple',
    },
];

const featureCards = [
    {
        image: "https://picsum.photos/seed/bulk/800/600",
        tag: "Bulk Mode",
        title: "1000+ Results/Click",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5"><circle cx="6" cy="6" r="3"></circle><path d="M8.12 8.12 12 12"></path><path d="M20 4 8.12 15.88"></path><circle cx="6" cy="18" r="3"></circle><path d="M14.8 14.8 20 20"></path></svg>,
        aspect: '4/3'
    },
    {
        image: "https://picsum.photos/seed/api/800/600",
        tag: "API Access",
        title: "Seamless Integration",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-[14px] h-[14px]"><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"></path><path d="m6.2 5.3 3.1 3.9"></path><path d="m12.4 3.4 3.1 4"></path><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"></path></svg>,
        aspect: '4/3'
    },
    {
        image: "https://picsum.photos/seed/export/800/1000",
        tag: "Data Export",
        title: "CSV & JSON Exports",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-[14px] h-[14px]"><path d="M2 10v3"></path><path d="M6 6v11"></path><path d="M10 3v18"></path><path d="M14 8v7"></path><path d="M18 5v13"></path><path d="M22 10v3"></path></svg>,
        aspect: '4/5'
    },
    {
        image: "https://picsum.photos/seed/proxy/800/1000",
        tag: "Proxy Rotation",
        title: "Reliable & Fresh Data",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5"><path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"></path><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle></svg>,
        aspect: '4/5'
    },
];

const Features: React.FC = () => {
    return (
        <section className="sm:p-8 bg-neutral-900/60 max-w-7xl border-white/10 border rounded-3xl mt-32 mx-auto pt-6 px-6 pb-6 relative backdrop-blur border-gradient [animation:fadeSlideIn_0.8s_ease-out_0.1s_both] animate-on-scroll" id="features">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-start relative z-10">
                <div className="flex flex-col min-h-full justify-between">
                    <div>
                        <div className="flex gap-6 sm:px-0 pr-1 pl-1 items-center">
                            <span className="inline-flex items-center gap-2 text-sm">
                                <span className="text-4xl font-medium text-zinc-100 tracking-tight">Features</span>
                            </span>
                            <span aria-hidden="true" role="separator" className="w-px bg-white/10 h-10"></span>
                            <span className="text-sm text-zinc-400">Scraping Power</span>
                        </div>
                        <div className="h-px bg-white/10 mt-4"></div>

                        <div className="mt-8 relative">
                            <div className="hidden sm:flex flex-col gap-4 relative text-neutral-300 bg-transparent pr-4 pl-4">
                                {featuresTimeline.map((feature, index) => (
                                    <div key={feature.name} className="relative">
                                        {index < featuresTimeline.length - 1 && (
                                            <div className={`absolute left-2 top-8 bottom-0 w-px bg-gradient-to-b from-${feature.color}-400 via-${featuresTimeline[index + 1].color}-400 to-${featuresTimeline[index + 1].color}-400`}></div>
                                        )}
                                        <div className="flex gap-4 items-start">
                                            <div className={`flex-shrink-0 w-4 h-4 z-10 relative bg-neutral-900 border-${feature.color}-400 border-2 rounded-full mt-0.5`}>
                                                <div className={`w-1.5 h-1.5 absolute top-0.5 left-0.5 bg-${feature.color}-400 rounded-full`}></div>
                                            </div>
                                            <div className={`flex-1 ${index < featuresTimeline.length - 1 ? 'pb-6' : ''}`}>
                                                <span className={`text-sm font-medium text-${feature.color}-300`}>{feature.name}</span>
                                                <p className="text-xs text-neutral-400 mt-1">{feature.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="w-full mt-10">
                        <div>
                            <p className="text-sm font-medium text-white tracking-tight">Automate Your Lead Generation</p>
                            <p className="text-sm text-neutral-300 mt-1 max-w-sm">
                                Bulk scraping, precise data extraction, and developer-friendly APIs to keep your projects flowing with fresh data.
                            </p>
                            <AnimatedButton className="mt-4 max-w-[200px]">
                                Get Started
                            </AnimatedButton>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 relative">
                    {featureCards.map(card => (
                         <article key={card.title} className={`relative overflow-hidden aspect-[${card.aspect.replace('/', '-')}] bg-center bg-cover rounded-2xl border-gradient`} style={{backgroundImage: `url(${card.image})`}}>
                            <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/15 to-black/60"></div>
                            <div className="absolute top-3 left-3">
                                <span className="inline-flex items-center gap-2 text-xs text-white/90 bg-white/10 border-white/15 border rounded-full py-1.5 px-1.5 backdrop-blur">
                                    {card.icon}
                                </span>
                            </div>
                            <div className="absolute top-3 right-3">
                                <span className="inline-flex items-center gap-2 text-xs text-white/90 bg-white/10 border-white/15 border rounded-full py-1.5 px-3 backdrop-blur">
                                    {card.tag}
                                </span>
                            </div>
                            <div className="absolute bottom-3 left-3 right-3">
                                <p className="text-white text-lg font-medium tracking-tight leading-tight">{card.title}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
