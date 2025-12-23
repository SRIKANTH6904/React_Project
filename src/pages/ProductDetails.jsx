import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import Button from '../components/ui/Button';

const ProductDetails = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold text-gray-900">Product not found</h2>
                <Link to="/products" className="text-[var(--color-primary)] hover:underline mt-4 block">
                    Back to Products
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <Link to="/products" className="text-gray-500 hover:text-[var(--color-primary)] transition-colors inline-flex items-center gap-1 text-sm font-medium">
                    ← Back to Products
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                {/* Product Image */}
                <div className="bg-gray-100 rounded-3xl overflow-hidden shadow-sm h-96 md:h-auto">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Product Info */}
                <div className="flex flex-col justify-center">
                    <span className="inline-block px-3 py-1 rounded-full bg-purple-100 text-[var(--color-primary)] text-xs font-bold tracking-wide uppercase mb-4 w-fit">
                        {product.category}
                    </span>
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
                    <p className="text-2xl font-bold text-[var(--color-secondary)] mb-6">{product.price}</p>

                    <div className="prose prose-sm text-gray-600 mb-8">
                        <p className="text-base leading-relaxed">{product.description}</p>
                    </div>

                    <div className="mb-8">
                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Key Features</h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                            {product.features && product.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-2 text-gray-600 text-sm">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]"></span>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex gap-4 border-t border-gray-100 pt-8">
                        <Button variant="primary" className="flex-1 py-4 text-center justify-center">
                            Request Quote
                        </Button>
                        <Button variant="outline" className="flex-1 py-4 text-center justify-center">
                            Download Spec Sheet
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
