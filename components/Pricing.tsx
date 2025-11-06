
import React from 'react';
import AnimatedButton from './AnimatedButton';
import { CheckIcon } from './Icons';

const PricingCard = ({ plan, isFeatured }: { plan: any, isFeatured?: boolean }) => {
    const cardClasses = isFeatured 
        ? "relative overflow-hidden sm:p-6 bg-gradient-to-b from-zinc-900/80 to-zinc-950/90 border-white/20 border rounded-2xl pt-5 px-5 pb-5 shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)] backdrop-blur-xl border-gradient"
        : "relative overflow-hidden sm:p-6 bg-gradient-to-b from-zinc-900/70 to-zinc-950/80 border-white/10 border rounded-2xl pt-5 px-5 pb-5 backdrop-blur-xl border-gradient";

    return (
        <article className={cardClasses}>
            <div className="flex items-center justify-between text-xs">
                <div className="inline-flex items-center gap-2 text-zinc-400">
                    <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-950/80 ring-1 ${isFeatured ? 'ring-indigo-500/20' : 'ring-white/10'} text-zinc-300 backdrop-blur`}>
                        {plan.id}
                    </span>
                </div>
                <div className="inline-flex items-center gap-1 text-zinc-400">
                    {plan.setupTime}
                </div>
            </div>

            <div className="mt-5 flex items-start justify-between">
                <div>
                    <h3 className="text-2xl sm:text-3xl text-white font-medium tracking-tight">{plan.name}</h3>
                    <p className="mt-1 text-sm text-zinc-400">{plan.description}</p>
                </div>
                <div className="text-right">
                    <p className="text-2xl sm:text-3xl text-white font-medium tracking-tight">{plan.price}</p>
                    <p className="text-xs text-zinc-500">{plan.period}</p>
                </div>
            </div>

            {plan.name === 'Scale' ? (
                <button className="mt-5 inline-flex items-center justify-center gap-2 h-11 w-full rounded-full bg-white/20 text-white text-sm font-normal hover:bg-white/30 transition backdrop-blur border border-white/20">
                    Contact Sales
                </button>
            ) : (
                <AnimatedButton className="mt-5 w-full">Get Started</AnimatedButton>
            )}

            <div className="mt-6">
                <p className="text-xs text-zinc-400">{plan.featureTitle}</p>
                <ul className="mt-3 space-y-3">
                    {plan.features.map((feature: string) => (
                        <li key={feature} className="flex items-start gap-3">
                            <span className={`mt-0.5 h-5 w-5 rounded-full bg-zinc-900/70 border ${isFeatured ? 'border-indigo-500/20' : 'border-white/10'} flex items-center justify-center backdrop-blur`}>
                                <CheckIcon className="h-3.5 w-3.5 text-green-400" />
                            </span>
                            <span className="text-sm text-zinc-300">{feature}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
};

const pricingPlans = [
    {
        id: '01',
        name: 'Hobby',
        description: 'For small projects and testing.',
        price: '$49',
        period: 'per month',
        setupTime: 'Instant Setup',
        featureTitle: 'Everything you need to start:',
        features: ['1,000 scrapes/month', '10 states included', 'Email support']
    },
    {
        id: '02',
        name: 'Growth',
        description: 'For startups and agencies scaling up.',
        price: '$149',
        period: 'per month',
        setupTime: 'Instant Setup',
        featureTitle: 'Everything in Hobby, plus:',
        features: ['10,000 scrapes/month', 'All 50+ states', 'Priority API access & support']
    },
    {
        id: '03',
        name: 'Scale',
        description: 'For large-scale data operations.',
        price: 'Custom',
        period: 'contact sales',
        setupTime: 'Custom onboarding',
        featureTitle: 'Everything in Growth, plus:',
        features: ['Custom scrape volume', 'Dedicated infrastructure & 99.9% SLA', '24/7 phone support & dedicated CSM']
    }
];

const Pricing: React.FC = () => {
    return (
        <section className="sm:p-8 bg-zinc-900/50 bg-[url('https://picsum.photos/seed/bg/1920/1080')] bg-cover border-zinc-800 rounded-[36px] mt-10 mx-4 sm:mx-8 pt-6 px-6 pb-6 border-gradient [animation:fadeSlideIn_0.8s_ease-out_0.3s_both] animate-on-scroll" id="pricing">
            <div className="flex gap-6 sm:px-0 pr-1 pl-1 items-center">
                <span className="inline-flex items-center gap-2 text-sm">
                    <span className="text-4xl font-medium text-zinc-100 tracking-tight">Pricing</span>
                </span>
                <span aria-hidden="true" role="separator" className="w-px bg-white/10 h-10"></span>
                <span className="text-sm text-zinc-400">Scale with confidence</span>
            </div>
            <div className="h-px bg-white/10 mt-4"></div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-7xl mt-8 mx-auto">
                <PricingCard plan={pricingPlans[0]} />
                <PricingCard plan={pricingPlans[1]} isFeatured={true} />
                <PricingCard plan={pricingPlans[2]} />
            </div>

            <div className="flex flex-col text-center mt-6 items-center">
                <p className="text-xs text-zinc-400">
                    All plans include a 7-day free trial.
                    <a href="#" className="underline decoration-zinc-700 underline-offset-4 text-zinc-300 hover:text-white">
                        {' '}View detailed comparison
                    </a>.
                </p>
            </div>
        </section>
    );
};

export default Pricing;
