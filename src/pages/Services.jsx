import React, { useEffect } from 'react';
import { Truck, PenTool, Shield, Wrench, RefreshCcw, Headset } from 'lucide-react';
import { motion } from 'framer-motion';

const servicesList = [
    {
        icon: <Truck className="w-8 h-8 text-accent" />,
        title: 'Free Delivery & Installation',
        desc: 'Enjoy complimentary express delivery and professional setup by our expert technicians anywhere in Goa.'
    },
    {
        icon: <PenTool className="w-8 h-8 text-accent" />,
        title: 'Custom Home Theater Design',
        desc: 'We offer bespoke home theater acoustic planning and installation to give you a true cinematic experience.'
    },
    {
        icon: <Shield className="w-8 h-8 text-accent" />,
        title: 'Extended Warranty Support',
        desc: 'Protect your investments with our exclusive in-house extended warranty plans covering all major repairs.'
    },
    {
        icon: <Wrench className="w-8 h-8 text-accent" />,
        title: 'Expert Repair Center',
        desc: 'Our certified engineers provide quick and reliable repair services for out-of-warranty devices using genuine parts.'
    },
    {
        icon: <RefreshCcw className="w-8 h-8 text-accent" />,
        title: 'Easy Exchange & Upgrade',
        desc: 'Trade in your old electronics for the best market value when you upgrade to the latest tech in our showroom.'
    },
    {
        icon: <Headset className="w-8 h-8 text-accent" />,
        title: 'Priority Support',
        desc: 'Dedicated hotline and priority WhatsApp support for all our premium customers, 7 days a week.'
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Services = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <span className="text-accent font-medium tracking-wider text-sm uppercase mb-4 block">Dedicated Care</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Our Services</h1>
                    <p className="text-secondary text-lg max-w-2xl mx-auto">
                        We believe that purchasing premium technology is just the beginning of our relationship.
                        Experience uncompromising support and care throughout your ownership journey.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {servicesList.map((service, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            className="bg-white rounded-[2rem] p-10 border border-gray-100 hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] transition-shadow duration-500"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-background flex items-center justify-center mb-8">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-primary tracking-tight mb-4">
                                {service.title}
                            </h3>
                            <p className="text-secondary leading-relaxed">
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </div>
    );
};

export default Services;
