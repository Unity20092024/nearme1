
import React from 'react';

const Footer: React.FC = () => {
    return (
        <div className="relative overflow-hidden ring-1 ring-white/10 text-white bg-zinc-950 rounded-3xl mb-8 mx-4 mt-10 border-gradient [animation:fadeSlideIn_0.8s_ease-out_0.4s_both] animate-on-scroll">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10"></div>

            <div className="relative sm:px-10 lg:px-14 lg:py-16 pt-12 px-6 pb-12">
                <div className="flex flex-col lg:flex-row items-start justify-between gap-10">
                    <div className="max-w-md">
                        <a href="#" className="inline-flex items-center gap-3">
                            <span className="text-xl font-bold tracking-tight">
                                GEOSCRAPER
                            </span>
                        </a>
                        <p className="mt-4 text-sm text-white/70 leading-relaxed">
                            The ultimate tool for developers and marketers to scrape local business data at scale. Fast, reliable, and easy to integrate.
                        </p>

                        <form className="mt-6 flex items-center gap-2">
                            <div className="flex-1">
                                <label htmlFor="nl-email" className="sr-only">Email</label>
                                <input id="nl-email" type="email" required placeholder="Your email" className="w-full rounded-full bg-white/5 text-white placeholder-white/50 px-4 py-3 text-sm ring-1 ring-white/10 focus:ring-2 focus:ring-white/30 outline-none" />
                            </div>
                            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-white text-zinc-900 px-4 py-3 text-sm ring-1 ring-white/10 hover:bg-zinc-100 transition">
                                Subscribe
                            </button>
                        </form>
                        <p className="mt-2 text-xs text-white/60">
                            API updates & tutorials. No spam.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 w-full lg:w-auto">
                        <div>
                            <p className="text-sm font-medium text-white/80 tracking-tight">Product</p>
                            <ul className="mt-3 space-y-2 text-sm text-white/60">
                                <li><a href="#" className="hover:text-white">Features</a></li>
                                <li><a href="#" className="hover:text-white">Use Cases</a></li>
                                <li><a href="#" className="hover:text-white">Pricing</a></li>
                            </ul>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-white/80 tracking-tight">Developers</p>
                            <ul className="mt-3 space-y-2 text-sm text-white/60">
                                <li><a href="#" className="hover:text-white">API Docs</a></li>
                                <li><a href="#" className="hover:text-white">Status</a></li>
                                <li><a href="#" className="hover:text-white">Integrations</a></li>
                            </ul>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-white/80 tracking-tight">Company</p>
                            <ul className="mt-3 space-y-2 text-sm text-white/60">
                                <li><a href="#" className="hover:text-white">About</a></li>
                                <li><a href="#" className="hover:text-white">Blog</a></li>
                                <li><a href="#" className="hover:text-white">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-white/60">
                        © {new Date().getFullYear()} GeoScraper. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2">
                         <a href="#" className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-white/80"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                        </a>
                        <a href="#" className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-white/80"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
