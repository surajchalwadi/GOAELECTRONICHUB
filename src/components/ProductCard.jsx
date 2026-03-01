import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
        >
            <Link
                to={`/product/${product.id}`}
                className="block group relative bg-white rounded-[2rem] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 overflow-hidden border border-gray-100 border-opacity-50"
            >
                <div className="absolute top-6 left-6 z-10 flex flex-col gap-1">
                    <span className="text-xs font-semibold text-accent uppercase tracking-wider">{product.category}</span>
                    <h3 className="text-xl font-bold text-primary">{product.name}</h3>
                </div>

                <div className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-background flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 text-primary" />
                </div>

                <div className="w-full h-64 mt-20 relative flex items-center justify-center">
                    {/* Subtle background glow effect behind image */}
                    <div className="absolute inset-0 bg-accent/5 rounded-full blur-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 group-hover:bg-accent/10 transition-colors duration-500" />

                    <img
                        src={product.fallbackImage}
                        alt={product.name}
                        className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-out relative z-10 drop-shadow-md"
                    />
                </div>

                <div className="mt-6 flex items-center justify-between">
                    <p className="text-secondary text-sm line-clamp-2 max-w-[70%]">
                        {product.description}
                    </p>
                    <span className="font-semibold text-lg text-primary tracking-tight">{product.price}</span>
                </div>
            </Link>
        </motion.div>
    );
};

export default ProductCard;
