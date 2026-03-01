import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Zap, Headphones, ArrowRight, Star, Tv, Volume2, Thermometer, Wind, Coffee, Monitor } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';

gsap.registerPlugin(ScrollTrigger);

/* ── Dummy Data ─────────────────────────────────── */
const categories = [
    { label: 'Smart TVs', icon: <Tv className="w-7 h-7" />, count: '80+ Products', color: '#8B5CF6', bg: '#EDE9FE', img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=400' },
    { label: 'Audio & Speakers', icon: <Volume2 className="w-7 h-7" />, count: '60+ Products', color: '#0EA5E9', bg: '#E0F2FE', img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=400' },
    { label: 'Refrigerators', icon: <Thermometer className="w-7 h-7" />, count: '40+ Products', color: '#10B981', bg: '#D1FAE5', img: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&q=80&w=400' },
    { label: 'Air Conditioners', icon: <Wind className="w-7 h-7" />, count: '50+ Products', color: '#F59E0B', bg: '#FEF3C7', img: 'https://images.unsplash.com/photo-1635048424329-a9bfb146d7aa?auto=format&fit=crop&q=80&w=400' },
    { label: 'Kitchen Appliances', icon: <Coffee className="w-7 h-7" />, count: '70+ Products', color: '#EF4444', bg: '#FEE2E2', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=400' },
    { label: 'Monitors & PC', icon: <Monitor className="w-7 h-7" />, count: '30+ Products', color: '#6366F1', bg: '#EEF2FF', img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=400' },
];

const hotProducts = [
    { id: 1, name: 'Samsung 65" QLED 4K TV', category: 'Televisions', price: '₹85,000', oldPrice: '₹1,40,000', rating: 4.9, reviews: 128, badge: 'HOT', img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=400' },
    { id: 2, name: 'JBL PartyBox 710', category: 'Audio', price: '₹64,999', oldPrice: '₹79,000', rating: 4.8, reviews: 95, badge: '18% OFF', img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=400' },
    { id: 3, name: 'LG 190L Refrigerator', category: 'Home Appliances', price: '₹17,500', oldPrice: '₹22,000', rating: 4.7, reviews: 64, badge: 'TOP RATED', img: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&q=80&w=400' },
    { id: 4, name: 'Sony Bravia 55" OLED', category: 'Televisions', price: '₹1,10,000', oldPrice: '₹1,50,000', rating: 4.9, reviews: 210, badge: '27% OFF', img: 'https://images.unsplash.com/photo-1601944177325-f8867652837f?auto=format&fit=crop&q=80&w=400' },
    { id: 5, name: 'Daikin 1.5T Split AC', category: 'Air Conditioner', price: '₹42,000', oldPrice: '₹52,000', rating: 4.6, reviews: 88, badge: 'HOT', img: 'https://images.unsplash.com/photo-1635048424329-a9bfb146d7aa?auto=format&fit=crop&q=80&w=400' },
    { id: 6, name: 'Prestige Elite Mixer', category: 'Kitchen', price: '₹3,200', oldPrice: '₹4,500', rating: 4.5, reviews: 312, badge: 'BEST SELLER', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=400' },
    { id: 7, name: 'Bose QuietComfort 45', category: 'Headphones', price: '₹32,000', oldPrice: '₹40,000', rating: 4.8, reviews: 175, badge: '20% OFF', img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=400' },
    { id: 8, name: 'Western 320L Deep Freezer', category: 'Commercial', price: '₹28,500', oldPrice: '₹35,000', rating: 4.7, reviews: 42, badge: 'HOT', img: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&q=80&w=400' },
];

const badgeColor = (badge) => {
    if (badge.includes('OFF') || badge === 'HOT') return { bg: '#FEE2E2', text: '#EF4444' };
    if (badge === 'BEST SELLER') return { bg: '#FEF3C7', text: '#F59E0B' };
    if (badge === 'TOP RATED') return { bg: '#D1FAE5', text: '#10B981' };
    return { bg: '#EDE9FE', text: '#8B5CF6' };
};

/* ── Product Card ─────────────────────────────── */
function ProductCard({ p }) {
    const bc = badgeColor(p.badge);
    return (
        <Link to="/products" className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-1 flex flex-col">
            <div className="relative aspect-square overflow-hidden bg-gray-50">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full"
                    style={{ background: bc.bg, color: bc.text }}>{p.badge}</span>
            </div>
            <div className="p-4 flex flex-col gap-1 flex-1">
                <div className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">{p.category}</div>
                <div className="text-sm font-bold text-gray-900 leading-tight line-clamp-2">{p.name}</div>
                <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < Math.round(p.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                    ))}
                    <span className="text-[10px] text-gray-400 ml-1">({p.reviews})</span>
                </div>
                <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-base font-black text-gray-900">{p.price}</span>
                    <span className="text-xs text-gray-400 line-through">{p.oldPrice}</span>
                </div>
            </div>
        </Link>
    );
}

/* ── Home Page ─────────────────────────────────── */
const Home = () => {
    const contentRef = useRef(null);

    useEffect(() => {
        const sections = gsap.utils.toArray('.reveal-section');
        sections.forEach((section) => {
            gsap.fromTo(section,
                { autoAlpha: 0, y: 50 },
                {
                    duration: 1,
                    autoAlpha: 1,
                    y: 0,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 82%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
        return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
    }, []);

    return (
        <div className="w-full bg-[#F9FAFB] relative" ref={contentRef}>

            {/* HERO */}
            <Hero />

            {/* ── SHOP BY CATEGORIES ── */}
            <section className="py-20 bg-white reveal-section">
                <div className="max-w-7xl mx-auto px-6 md:px-12">

                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <span className="text-xs font-semibold tracking-[0.15em] uppercase text-purple-600 mb-3 block">Browse All</span>
                            <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">Shop by Categories</h2>
                            <p className="text-gray-400 mt-2 text-sm">500+ unique products across 6 categories</p>
                        </div>
                        <Link to="/products" className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors border-b border-purple-300 pb-0.5">
                            All Categories <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {categories.map((cat, i) => (
                            <Link to="/products" key={i}
                                className="group flex flex-col items-center gap-3 p-4 rounded-2xl border border-gray-100 bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer text-center">
                                <div className="w-full aspect-square rounded-xl overflow-hidden mb-1">
                                    <img src={cat.img} alt={cat.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                </div>
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                                    style={{ background: cat.bg, color: cat.color }}>
                                    {cat.icon}
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-gray-900 leading-tight">{cat.label}</div>
                                    <div className="text-[10px] text-gray-400 mt-0.5">{cat.count}</div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── PROMO BANNERS ── */}
            <section className="py-16 bg-[#F9FAFB] reveal-section">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Banner 1 */}
                        <div className="relative rounded-3xl overflow-hidden aspect-[16/7] group cursor-pointer">
                            <img src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=900" alt="TV Room" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
                            <div className="absolute inset-0 flex flex-col justify-center p-8">
                                <span className="text-xs font-bold text-purple-300 tracking-widest uppercase mb-2">50% Off On All Orders</span>
                                <h3 className="text-3xl font-black text-white leading-tight mb-4">Living Room<br />Entertainment</h3>
                                <Link to="/products"
                                    className="inline-flex items-center gap-2 bg-purple-600 text-white px-5 py-2.5 rounded-full text-xs font-bold w-fit hover:bg-purple-700 transition-colors">
                                    Shop Now <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                        {/* Banner 2 */}
                        <div className="relative rounded-3xl overflow-hidden aspect-[16/7] group cursor-pointer">
                            <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=900" alt="Kitchen Room" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
                            <div className="absolute inset-0 flex flex-col justify-center p-8">
                                <span className="text-xs font-bold text-emerald-300 tracking-widest uppercase mb-2">50% Off On All Orders</span>
                                <h3 className="text-3xl font-black text-white leading-tight mb-4">Kitchen &<br />Appliances</h3>
                                <Link to="/products"
                                    className="inline-flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-full text-xs font-bold w-fit hover:bg-emerald-700 transition-colors">
                                    Shop Now <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── HOT PRODUCTS ── */}
            <section className="py-20 bg-white reveal-section">
                <div className="max-w-7xl mx-auto px-6 md:px-12">

                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <span className="text-xs font-semibold tracking-[0.15em] uppercase text-purple-600 mb-3 block">Featured</span>
                            <h2 className="text-3xl md:text-4xl font-black text-gray-900">Hot Products</h2>
                        </div>
                        <div className="hidden md:flex items-center gap-2">
                            {['Latest Products', 'Top Rated', 'Best Sellers'].map((tab, i) => (
                                <button key={i}
                                    className={`text-xs font-semibold px-4 py-2 rounded-full transition-all ${i === 0 ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                        {hotProducts.map((p) => <ProductCard key={p.id} p={p} />)}
                    </div>

                    <div className="flex justify-center mt-12">
                        <Link to="/products"
                            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                            View All Products <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── WHY CHOOSE US ── */}
            <section className="py-24 bg-[#F9FAFB] reveal-section">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="text-center mb-16">
                        <span className="text-xs font-semibold tracking-[0.15em] uppercase text-purple-600 mb-3 block">Our Promise</span>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Why Choose Us</h2>
                        <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
                            More than products — we deliver a seamless experience from selection to support.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: <ShieldCheck className="w-7 h-7 text-purple-600" />, color: '#EDE9FE', title: 'Official Warranty', desc: 'All products carry brand warranty and authentic guarantees for total peace of mind.' },
                            { icon: <Zap className="w-7 h-7 text-amber-500" />, color: '#FEF3C7', title: 'Fast Setup', desc: 'Complimentary delivery and professional installation for all large appliances.' },
                            { icon: <Headphones className="w-7 h-7 text-sky-500" />, color: '#E0F2FE', title: 'Premium Support', desc: 'Our support team is available 7 days a week, year-round, for all post-purchase queries.' },
                        ].map((f, i) => (
                            <div key={i} className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group hover:-translate-y-1">
                                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-400"
                                    style={{ background: f.color }}>
                                    {f.icon}
                                </div>
                                <h3 className="text-lg font-black text-gray-900 mb-3">{f.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── OUR SHOWROOM ── */}
            <section className="py-20 bg-white reveal-section">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="text-center mb-14">
                        <span className="text-xs font-semibold tracking-[0.15em] uppercase text-purple-600 mb-3 block">Visit Us</span>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Our Showroom</h2>
                        <p className="text-gray-400 max-w-xl mx-auto text-sm">Experience our premium range in person — from commercial refrigeration to the latest home entertainment.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            { src: '/store-1.jpg.png', label: 'Commercial Freezers' },
                            { src: '/store-2.jpg.png', label: 'JBL Audio Section' },
                            { src: '/store-3.jpg.png', label: 'TV Display Wall' },
                            { src: '/store-4.jpg.png', label: 'Home Appliances' },
                        ].map((item, i) => (
                            <div key={i} className="aspect-video bg-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 group relative">
                                <img src={item.src} alt={item.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <span className="text-white font-bold text-lg">{item.label}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── AUDIO FEATURE BANNER ── */}
            <section className="py-20 bg-[#F9FAFB] reveal-section">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3 pointer-events-none" />
                        <div className="flex-1 z-10">
                            <span className="px-4 py-1.5 rounded-full bg-purple-600/20 text-purple-400 text-xs font-bold tracking-wider inline-block mb-6">New Arrival</span>
                            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-6">Discover the<br />Perfect Sound.</h2>
                            <p className="text-gray-400 text-base mb-8 max-w-md">Immerse yourself in crystal-clear audio with spatial audio technology — designed for studio-quality experiences at home.</p>
                            <Link to="/products" className="inline-flex items-center gap-2 font-bold text-purple-400 border-b border-purple-400/40 hover:border-purple-400 pb-0.5 hover:text-purple-300 transition-colors text-sm">
                                View Audio Collection <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="flex-1 w-full relative z-10 flex justify-center">
                            <div className="relative w-full aspect-square max-w-sm bg-white/5 rounded-full flex items-center justify-center p-8 overflow-hidden group border border-white/10">
                                <img src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800" alt="Premium Headphones"
                                    className="w-full h-full object-cover mix-blend-luminosity group-hover:scale-110 transition-transform duration-700 ease-out" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
