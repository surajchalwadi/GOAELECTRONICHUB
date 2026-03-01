import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, ChevronLeft, ChevronRight, Zap, Shield, Truck } from 'lucide-react';
import { generateWhatsAppLink, defaultEnquiryMessage } from '../utils/whatsapp';

const slides = [
    {
        badge: 'New Arrivals 2025',
        headline: ['Latest', 'Electronics'],
        sub: 'Premium home appliances, audio systems & smart TVs — all under one roof in Goa.',
        accent: '#8B5CF6',
        accentLight: '#EDE9FE',
        tag: '01',
        product: {
            name: 'Samsung 65" QLED 4K',
            category: 'Smart Televisions',
            price: '₹85,000',
            rating: 4.9,
            reviews: 128,
            badge: '40% OFF',
            img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=800',
        },
    },
    {
        badge: 'Top Rated Audio',
        headline: ['Premium', 'Sound'],
        sub: 'Experience concert-level audio at home with JBL, Sony & Bose — now in Goa.',
        accent: '#0EA5E9',
        accentLight: '#E0F2FE',
        tag: '02',
        product: {
            name: 'JBL PartyBox 710',
            category: 'Party Speakers',
            price: '₹64,999',
            rating: 4.8,
            reviews: 95,
            badge: 'HOT',
            img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=800',
        },
    },
    {
        badge: 'Home Appliances',
        headline: ['Smart', 'Living'],
        sub: 'From refrigerators to mixer grinders — equip your kitchen with the best appliances.',
        accent: '#10B981',
        accentLight: '#D1FAE5',
        tag: '03',
        product: {
            name: 'LG 190L Refrigerator',
            category: 'Home Appliances',
            price: '₹17,500',
            rating: 4.7,
            reviews: 64,
            badge: 'BEST SELLER',
            img: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&q=80&w=800',
        },
    },
];

const stats = [
    { value: '500+', label: 'Products' },
    { value: '30+', label: 'Brands' },
    { value: '15+', label: 'Years Trust' },
];

const perks = [
    { icon: <Shield className="w-4 h-4" />, text: 'Official Warranty' },
    { icon: <Truck className="w-4 h-4" />, text: 'Free Delivery' },
    { icon: <Zap className="w-4 h-4" />, text: 'Same Day Setup' },
];

export default function Hero() {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);
    const waLink = generateWhatsAppLink(defaultEnquiryMessage);

    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setCurrent((p) => (p + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const go = (idx) => {
        setDirection(idx > current ? 1 : -1);
        setCurrent(idx);
    };
    const prev = () => { setDirection(-1); setCurrent((p) => (p - 1 + slides.length) % slides.length); };
    const next = () => { setDirection(1); setCurrent((p) => (p + 1) % slides.length); };

    const slide = slides[current];

    const textVariants = {
        enter: (d) => ({ opacity: 0, y: d > 0 ? 40 : -40 }),
        center: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
        exit: (d) => ({ opacity: 0, y: d > 0 ? -40 : 40, transition: { duration: 0.4 } }),
    };

    const imgVariants = {
        enter: (d) => ({ opacity: 0, x: d > 0 ? 80 : -80, scale: 0.93 }),
        center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
        exit: (d) => ({ opacity: 0, x: d > 0 ? -60 : 60, scale: 0.95, transition: { duration: 0.4 } }),
    };

    return (
        <section className="relative w-full min-h-[100svh] bg-[#F4F5F7] overflow-hidden flex flex-col">
            {/* ── Background gradient blob ── */}
            <div
                className="absolute inset-0 pointer-events-none transition-all duration-700"
                style={{ background: `radial-gradient(ellipse 70% 60% at 70% 40%, ${slide.accentLight}99 0%, transparent 70%)` }}
            />
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03]"
                style={{ backgroundImage: 'linear-gradient(to right,#000 1px,transparent 1px),linear-gradient(to bottom,#000 1px,transparent 1px)', backgroundSize: '60px 60px' }} />

            {/* ── Main Content ── */}
            <div className="relative flex-1 max-w-[1400px] mx-auto w-full px-6 md:px-12 lg:px-20 pt-28 pb-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-0">

                {/* LEFT: Text content */}
                <div className="flex-1 flex flex-col z-20 lg:pr-8">
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div key={current + '-text'} custom={direction} variants={textVariants} initial="enter" animate="center" exit="exit" className="flex flex-col">
                            {/* Badge */}
                            <div className="flex items-center gap-3 mb-6">
                                <span className="text-[11px] font-bold tracking-[0.15em] uppercase px-3 py-1.5 rounded-full text-white"
                                    style={{ background: slide.accent }}>{slide.badge}</span>
                                <span className="h-[1px] w-12 bg-gray-400/40" />
                                <span className="text-xs text-gray-400 font-medium tracking-wider">{slide.tag} / 03</span>
                            </div>

                            {/* Headline */}
                            <h1 className="font-black leading-[1] tracking-tight text-gray-900 mb-2"
                                style={{ fontSize: 'clamp(52px, 8vw, 110px)' }}>
                                {slide.headline[0]}
                            </h1>
                            <h1 className="font-black leading-[1] tracking-tight mb-6"
                                style={{ fontSize: 'clamp(52px, 8vw, 110px)', color: slide.accent }}>
                                {slide.headline[1]}
                            </h1>

                            {/* Divider */}
                            <div className="w-16 h-1 rounded-full mb-6" style={{ background: slide.accent }} />

                            {/* Sub text */}
                            <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-md mb-8">
                                {slide.sub}
                            </p>

                            {/* CTAs */}
                            <div className="flex flex-wrap gap-4 mb-10">
                                <a href="/products"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                                    style={{ background: slide.accent }}>
                                    Shop Now <ArrowRight className="w-4 h-4" />
                                </a>
                                <a href={waLink} target="_blank" rel="noreferrer"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-gray-800 font-semibold text-sm border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                                    Enquire Now
                                </a>
                            </div>

                            {/* Perks */}
                            <div className="flex flex-wrap gap-5">
                                {perks.map((p, i) => (
                                    <div key={i} className="flex items-center gap-2 text-gray-500 text-xs font-medium">
                                        <span className="text-gray-800" style={{ color: slide.accent }}>{p.icon}</span>
                                        {p.text}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Stats row */}
                    <div className="flex gap-8 mt-10 pt-8 border-t border-gray-200/60">
                        {stats.map((s, i) => (
                            <div key={i}>
                                <div className="text-2xl font-black text-gray-900 leading-none">{s.value}</div>
                                <div className="text-xs text-gray-400 font-medium mt-1">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT: Product visual */}
                <div className="flex-1 relative flex items-center justify-center z-20 lg:pl-8">
                    {/* Decorative circle */}
                    <div className="absolute w-[340px] h-[340px] md:w-[480px] md:h-[480px] rounded-full transition-all duration-700"
                        style={{ background: `radial-gradient(circle, ${slide.accentLight} 0%, transparent 70%)` }} />

                    {/* Product image */}
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div key={current + '-img'} custom={direction} variants={imgVariants} initial="enter" animate="center" exit="exit"
                            className="relative w-[300px] h-[340px] md:w-[400px] md:h-[450px] lg:w-[460px] lg:h-[520px]">

                            <motion.img
                                animate={{ y: [-10, 10, -10] }}
                                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                                src={slide.product.img}
                                alt={slide.product.name}
                                className="w-full h-full object-cover rounded-[40px] shadow-[0_40px_80px_rgba(0,0,0,0.14)]"
                            />

                            {/* Badge sticker */}
                            <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full text-[11px] font-black text-white shadow-lg"
                                style={{ background: slide.accent }}>
                                {slide.product.badge}
                            </div>

                            {/* Floating product card */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5, duration: 0.5 }}
                                className="absolute -right-4 md:-right-10 bottom-12 bg-white/90 backdrop-blur-xl rounded-2xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-white/80 w-[180px] md:w-[210px]">
                                <div className="text-[10px] text-gray-400 font-medium mb-1">{slide.product.category}</div>
                                <div className="text-sm font-bold text-gray-900 leading-tight mb-2">{slide.product.name}</div>
                                <div className="flex items-center gap-1 mb-2">
                                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                    <span className="text-xs font-semibold text-gray-800">{slide.product.rating}</span>
                                    <span className="text-xs text-gray-400">({slide.product.reviews})</span>
                                </div>
                                <div className="text-base font-black" style={{ color: slide.accent }}>{slide.product.price}</div>
                            </motion.div>

                            {/* Category tag */}
                            <div className="absolute -left-4 md:-left-8 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-xl rounded-xl px-3 py-2 shadow-lg border border-white/80">
                                <div className="text-[10px] text-gray-400 font-medium">Category</div>
                                <div className="text-xs font-bold text-gray-900">{slide.product.category}</div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* ── Bottom bar: Slide controls + nav dots ── */}
            <div className="relative z-20 max-w-[1400px] mx-auto w-full px-6 md:px-12 lg:px-20 pb-8 flex items-center justify-between">
                {/* Dots */}
                <div className="flex gap-2 items-center">
                    {slides.map((_, i) => (
                        <button key={i} onClick={() => go(i)}
                            className="rounded-full transition-all duration-500 focus:outline-none"
                            style={{
                                width: i === current ? '32px' : '8px',
                                height: '8px',
                                background: i === current ? slide.accent : '#D1D5DB',
                            }} />
                    ))}
                </div>

                {/* Arrows */}
                <div className="flex items-center gap-3">
                    <button onClick={prev} className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                        <ChevronLeft className="w-4 h-4 text-gray-700" />
                    </button>
                    <button onClick={next} className="w-10 h-10 rounded-full text-white flex items-center justify-center shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                        style={{ background: slide.accent }}>
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>

                {/* Slide label */}
                <div className="hidden md:flex items-center gap-3 text-gray-400 text-xs font-medium">
                    <span>Goa Electronic Hub</span>
                    <span className="h-[1px] w-8 bg-gray-300" />
                    <span>Est. 2010</span>
                </div>
            </div>
        </section>
    );
}
