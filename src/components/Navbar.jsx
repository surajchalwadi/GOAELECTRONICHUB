import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateWhatsAppLink, defaultEnquiryMessage } from '../utils/whatsapp';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: 'Services', path: '/services' },
        { name: 'Contact', path: '/contact' },
    ];

    const waLink = generateWhatsAppLink(defaultEnquiryMessage);

    return (
        <header className="fixed top-6 left-0 w-full z-50 flex justify-center px-4 md:px-8">
            <div className="bg-white/95 backdrop-blur-md rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50 w-full max-w-[1400px] px-6 py-3 flex items-center gap-4 transition-all duration-500 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">

                {/* Logo */}
                <Link to="/" className="flex items-center relative shrink-0">
                    <img src="/logo.png.png" alt="Electronic Hub" className="h-10 w-auto object-contain" />
                </Link>

                {/* Desktop Nav — centered in remaining space */}
                <nav className="hidden lg:flex items-center gap-8 flex-1 justify-center">
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path;
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-[15px] font-medium transition-all group flex items-center gap-1.5
                                    ${isActive ? 'text-emerald-500' : 'text-gray-900 hover:text-emerald-500'}`}
                            >
                                <span className={`text-emerald-400 font-normal transition-opacity ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>+</span>
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Desktop Buttons */}
                <div className="hidden lg:flex items-center gap-3 shrink-0">
                    <a
                        href={waLink}
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-300 text-white text-[14px] font-medium flex items-center gap-2 hover:shadow-[0_4px_20px_rgba(52,211,153,0.4)] transition-all hover:-translate-y-0.5"
                    >
                        <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                            <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3 text-white">
                                <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        Enquire Now
                    </a>
                    <Link
                        to="/products"
                        className="px-5 py-2.5 rounded-full bg-black text-white text-[14px] font-medium flex items-center gap-2 hover:shadow-[0_4px_20px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-0.5"
                    >
                        <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                            <span className="text-[11px]">$</span>
                        </div>
                        View Products
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="lg:hidden z-50 relative p-2 text-gray-900"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="fixed inset-0 bg-white/98 backdrop-blur-xl pt-32 px-6 lg:hidden flex flex-col items-center gap-8 min-h-screen"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="text-3xl font-serif text-gray-900 tracking-tight"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex flex-col gap-4 w-full max-w-sm mt-8">
                            <a
                                href={waLink}
                                target="_blank"
                                rel="noreferrer"
                                className="w-full py-4 rounded-full bg-emerald-400 text-white text-lg font-medium text-center shadow-lg"
                            >
                                Enquire Now
                            </a>
                            <Link
                                to="/products"
                                className="w-full py-4 rounded-full bg-black text-white text-lg font-medium text-center shadow-lg"
                            >
                                View Products
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
