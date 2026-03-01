import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { generateWhatsAppLink, defaultEnquiryMessage } from '../utils/whatsapp';

const Contact = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const waLink = generateWhatsAppLink(defaultEnquiryMessage);

    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Left info column */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <span className="text-accent font-medium tracking-wider text-sm uppercase mb-4 block">Get in Touch</span>
                        <h1 className="text-4xl md:text-6xl font-bold text-primary tracking-tight mb-6">Let's Talk Technology.</h1>
                        <p className="text-secondary text-lg mb-12 max-w-md">
                            Whether you need advice on your next home theater or have a support enquiry, our team is ready to assist you.
                        </p>

                        <div className="space-y-8 mb-12">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                                    <MapPin className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-primary text-lg mb-1">Our Showroom</h3>
                                    <p className="text-secondary">123 Main Street, Miramar<br />Panjim, Goa 403001</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                                    <Phone className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-primary text-lg mb-1">Contact Numbers</h3>
                                    <p className="text-secondary">+91 98765 43210</p>
                                    <p className="text-secondary">+91 98765 43211</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                                    <Clock className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-primary text-lg mb-1">Opening Hours</h3>
                                    <p className="text-secondary">Monday - Saturday: 10:00 AM - 8:30 PM</p>
                                    <p className="text-secondary">Sunday: 11:00 AM - 5:00 PM</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-x-4 flex">
                            <a
                                href={waLink}
                                target="_blank"
                                rel="noreferrer"
                                className="px-8 py-4 rounded-full bg-success text-white font-medium shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] hover:shadow-[0_6px_20px_rgba(16,185,129,0.23)] transition-all flex-1 text-center"
                            >
                                Chat on WhatsApp
                            </a>
                            <a
                                href="tel:+919876543210"
                                className="px-8 py-4 rounded-full bg-primary text-white font-medium shadow-md hover:bg-primary/90 transition-all flex-1 text-center"
                            >
                                Call Us Now
                            </a>
                        </div>
                    </motion.div>

                    {/* Right Map column - Abstract visual since it's a demo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden relative min-h-[500px] flex items-center justify-center"
                    >
                        {/* Mock Map Element */}
                        <div className="absolute inset-0 bg-gray-50 opacity-50" style={{
                            backgroundImage: 'radial-gradient(#d4d4d8 1px, transparent 1px)',
                            backgroundSize: '20px 20px'
                        }} />

                        <div className="relative z-10 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce">
                            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                                <MapPin className="w-6 h-6 text-accent" />
                            </div>
                            <div>
                                <p className="font-bold text-primary">Goa Electronic Hub</p>
                                <p className="text-xs text-secondary">Click to get directions</p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
