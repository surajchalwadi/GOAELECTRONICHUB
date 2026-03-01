import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Shield, Truck } from 'lucide-react';
import { motion } from 'framer-motion';
import { getProductById } from '../data/mockData';
import { generateWhatsAppLink, productEnquiryMessage } from '../utils/whatsapp';
import ProductScene from '../three/ProductScene';

const ProductDetails = () => {
    const { id } = useParams();
    const product = getProductById(id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) {
        return (
            <div className="min-h-screen pt-32 px-6 flex items-center justify-center text-primary">
                <h2>Product not found</h2>
            </div>
        );
    }

    const waLink = generateWhatsAppLink(productEnquiryMessage(product.name));

    return (
        <div className="min-h-screen bg-background pt-24 pb-20">

            {/* 3D Viewer Area & Basic Info */}
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <Link to="/products" className="inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors mb-8">
                    <ArrowLeft className="w-4 h-4" /> Back to Collection
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column: 3D model */}
                    <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden relative">
                        <ProductScene />
                    </div>

                    {/* Right Column: Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="flex flex-col"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <span className="text-sm font-semibold text-accent uppercase tracking-wider">{product.category}</span>
                            <span className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-medium flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> Available in Store
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight mb-4">
                            {product.name}
                        </h1>
                        <p className="text-2xl font-semibold text-primary/80 mb-6">{product.price}</p>

                        <p className="text-secondary text-lg leading-relaxed mb-8">
                            {product.description}
                        </p>

                        <div className="space-y-4 mb-10">
                            <div className="flex items-center gap-3 text-secondary">
                                <Shield className="w-5 h-5 text-accent" />
                                <span>1 Year Official Brand Warranty</span>
                            </div>
                            <div className="flex items-center gap-3 text-secondary">
                                <Truck className="w-5 h-5 text-accent" />
                                <span>Free Installation & Setup anywhere in Goa</span>
                            </div>
                        </div>

                        <a
                            href={waLink}
                            target="_blank"
                            rel="noreferrer"
                            className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-white text-center font-medium hover:bg-accent hover:shadow-[0_8px_30px_rgb(139,92,246,0.3)] transition-all duration-300"
                        >
                            Enquire on WhatsApp to Buy
                        </a>
                    </motion.div>
                </div>
            </div>

            {/* Specifications Area */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 mt-32">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-3xl font-bold text-primary mb-12 text-center">Technical Specifications</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto">
                        {/* Features List */}
                        <div>
                            <h3 className="text-xl font-semibold text-primary mb-6 border-b border-gray-100 pb-4">Key Features</h3>
                            <ul className="space-y-4">
                                {product.features.map((feat, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                                        </div>
                                        <span className="text-secondary">{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Spec Table */}
                        <div>
                            <h3 className="text-xl font-semibold text-primary mb-6 border-b border-gray-100 pb-4">Dimensions & Details</h3>
                            <dl className="divide-y divide-gray-100">
                                {Object.entries(product.specs).map(([key, value], idx) => (
                                    <div key={idx} className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                                        <dt className="text-primary font-medium">{key.replace(/([A-Z])/g, ' $1').trim()}</dt>
                                        <dd className="text-secondary sm:text-right">{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </motion.div>
            </div>

        </div>
    );
};

export default ProductDetails;
