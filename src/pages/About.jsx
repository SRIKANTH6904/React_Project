import React from 'react';
import Card from '../components/ui/Card';

const About = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">About React & Us</h1>
                <p className="mt-4 text-xl text-gray-500">Learn why we chose React technology for our platform.</p>
            </div>

            <div className="grid gap-12 lg:grid-cols-2">
                {/* React Info */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">What is React?</h2>
                        <p className="text-gray-600 leading-relaxed">
                            React is a JavaScript library for building user interfaces. It lets us compose complex UIs from small and isolated pieces of code called "components".
                            This entire website is a Single Page Application (SPA), meaning it loads a single HTML page and dynamically updates as you interact with it.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Why we use React?</h2>
                        <ul className="space-y-4">
                            <li className="flex gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">✓</div>
                                <div>
                                    <span className="font-bold text-gray-900">Component-Based:</span>
                                    <p className="text-sm text-gray-600">We build encapsulated components that manage their own state, then compose them to make complex UIs.</p>
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">✓</div>
                                <div>
                                    <span className="font-bold text-gray-900">Virtual DOM:</span>
                                    <p className="text-sm text-gray-600">React minimizes expensive DOM operations by updating only what changed, making the app incredibly fast.</p>
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">✓</div>
                                <div>
                                    <span className="font-bold text-gray-900">Ecoyystem:</span>
                                    <p className="text-sm text-gray-600">Backed by Facebook (Meta) and a massive community, ensuring long-term support and innovation.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* History Card */}
                <Card className="p-8 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
                    <h2 className="text-2xl font-bold mb-6 text-white">A Brief History of React</h2>
                    <div className="relative border-l-2 border-purple-500 ml-3 space-y-8 pb-4">
                        <div className="relative pl-8">
                            <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-purple-500 ring-4 ring-gray-800"></span>
                            <h3 className="text-lg font-bold text-purple-300">2011</h3>
                            <p className="text-gray-400 text-sm mt-1">Created by Jordan Walke at Facebook (first deployed on News Feed).</p>
                        </div>
                        <div className="relative pl-8">
                            <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-purple-500 ring-4 ring-gray-800"></span>
                            <h3 className="text-lg font-bold text-purple-300">2013</h3>
                            <p className="text-gray-400 text-sm mt-1">React was open-sourced at JSConf US.</p>
                        </div>
                        <div className="relative pl-8">
                            <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-purple-500 ring-4 ring-gray-800"></span>
                            <h3 className="text-lg font-bold text-purple-300">2016</h3>
                            <p className="text-gray-400 text-sm mt-1">React 15 released. Major rewrite mainly for performance and stability.</p>
                        </div>
                        <div className="relative pl-8">
                            <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-purple-500 ring-4 ring-gray-800"></span>
                            <h3 className="text-lg font-bold text-purple-300">2019</h3>
                            <p className="text-gray-400 text-sm mt-1">React 16.8 introduced Hooks, revolutionizing how we write components.</p>
                        </div>
                        <div className="relative pl-8">
                            <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white ring-4 ring-gray-800"></span>
                            <h3 className="text-lg font-bold text-white">Present Day</h3>
                            <p className="text-gray-400 text-sm mt-1">React 19 (Beta/RC) brings the compiler and server components era.</p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default About;
