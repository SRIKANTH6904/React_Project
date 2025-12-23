import React from 'react';
import Hero from '../components/ui/Hero';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';

const Home = () => {
    const technologies = [
        {
            name: 'HTML5',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
            description: 'The standard markup language for documents designed to be displayed in a web browser. It defines the structure and meaning of web content.'
        },
        {
            name: 'CSS3',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
            description: 'Style sheet language used for describing the presentation of a document written in HTML. It controls the layout, colors, and fonts.'
        },
        {
            name: 'JavaScript',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
            description: 'The programming language of the Web. It enables interactive web pages and is an essential part of web applications.'
        }
    ];

    return (
        <div>
            <Hero />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Built With Modern Standards</h2>
                    <p className="mt-4 text-xl text-gray-500">The core technologies powering the web and this application.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {technologies.map((tech) => (
                        <Card key={tech.name} className="flex flex-col items-center p-8 text-center hover:shadow-xl transition-all duration-300 border-t-4 border-t-gray-200 hover:border-t-[var(--color-primary)]">
                            <div className="w-24 h-24 mb-6 transition-transform hover:scale-110 duration-300">
                                <img src={tech.icon} alt={`${tech.name} logo`} className="w-full h-full object-contain" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{tech.name}</h3>
                            <p className="text-gray-600 leading-relaxed">{tech.description}</p>
                        </Card>
                    ))}
                </div>

                <div className="text-center mt-16 flex flex-col sm:flex-row justify-center gap-4">
                    <Link to="/learn-react">
                        <Button variant="primary" className="px-8 py-3 text-lg">Learn How React fits in</Button>
                    </Link>
                    <Link to="/products">
                        <Button variant="outline" className="px-8 py-3 text-lg">Browse Products</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Home;
