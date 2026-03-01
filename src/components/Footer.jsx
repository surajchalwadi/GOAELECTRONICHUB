import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <img src="/logo.png.png" alt="Electronic Hub" className="h-20 w-auto object-contain" />
                        </Link>
                        <p className="text-secondary text-sm leading-relaxed mb-6">
                            Premium electronics showroom providing the latest in home appliances, smartphones, and entertainment systems.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-secondary hover:text-accent hover:bg-accentLight/30 transition-colors">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-secondary hover:text-accent hover:bg-accentLight/30 transition-colors">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-secondary hover:text-accent hover:bg-accentLight/30 transition-colors">
                                <Twitter className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <div className="col-span-1">
                        <h3 className="font-semibold text-primary mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><Link to="/" className="text-secondary hover:text-accent text-sm transition-colors">Home</Link></li>
                            <li><Link to="/products" className="text-secondary hover:text-accent text-sm transition-colors">Products</Link></li>
                            <li><Link to="/services" className="text-secondary hover:text-accent text-sm transition-colors">Services</Link></li>
                            <li><Link to="/contact" className="text-secondary hover:text-accent text-sm transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="col-span-1">
                        <h3 className="font-semibold text-primary mb-6">Categories</h3>
                        <ul className="space-y-4">
                            <li><Link to="/products" className="text-secondary hover:text-accent text-sm transition-colors">Televisions</Link></li>
                            <li><Link to="/products" className="text-secondary hover:text-accent text-sm transition-colors">Smartphones</Link></li>
                            <li><Link to="/products" className="text-secondary hover:text-accent text-sm transition-colors">Home Appliances</Link></li>
                            <li><Link to="/products" className="text-secondary hover:text-accent text-sm transition-colors">Audio Systems</Link></li>
                        </ul>
                    </div>

                    <div className="col-span-1">
                        <h3 className="font-semibold text-primary mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                                <span className="text-secondary text-sm">123 Main Street, Panjim, Goa 403001</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-accent shrink-0" />
                                <span className="text-secondary text-sm">+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-accent shrink-0" />
                                <span className="text-secondary text-sm">hello@goaelectronichub.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-secondary text-sm text-center md:text-left">
                        © {new Date().getFullYear()} Goa Electronic Hub. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="text-xs text-secondary hover:text-primary">Privacy Policy</a>
                        <a href="#" className="text-xs text-secondary hover:text-primary">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
