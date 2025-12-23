import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 rounded bg-[var(--color-primary)] flex items-center justify-center text-white text-xs font-bold">P</div>
                            <span className="text-lg font-bold">PromoPro</span>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                            Elevating your brand with premium promotional products. Quality, creativity, and speed delivered.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Product</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-[var(--color-primary)]">New Arrivals</a></li>
                            <li><a href="#" className="hover:text-[var(--color-primary)]">Best Sellers</a></li>
                            <li><a href="#" className="hover:text-[var(--color-primary)]">Eco-Friendly</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-[var(--color-primary)]">About Us</a></li>
                            <li><a href="#" className="hover:text-[var(--color-primary)]">Contact</a></li>
                            <li><a href="#" className="hover:text-[var(--color-primary)]">Terms</a></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} PromoPro. All rights reserved.</p>
                    <p>Built with React & Tailwind v4</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
