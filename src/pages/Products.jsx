import React, { useState, useEffect } from 'react';
import { products, categories } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';

const Products = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const filteredProducts = activeCategory === "All"
        ? products
        : products.filter(p => p.category === activeCategory);

    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Header */}
                <div className="mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Our Collection</h1>
                        <p className="text-secondary text-lg max-w-2xl">
                            Explore our curated selection of premium electronics, chosen for their unparalleled design, reliability, and performance.
                        </p>
                    </motion.div>

                    {/* Filters */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="mt-10 flex flex-wrap items-center gap-3"
                    >
                        {["All", ...categories].map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat
                                        ? 'bg-primary text-white shadow-md'
                                        : 'bg-white text-secondary hover:text-primary hover:bg-gray-50 border border-gray-100'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </motion.div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map((product, idx) => (
                        <ProductCard key={product.id} product={product} index={idx} />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="py-20 text-center text-secondary">
                        No products found in this category.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Products;
