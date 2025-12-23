import React from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';

const LearnReact = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            {/* Header */}
            <div className="text-center mb-16">
                <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
                    React Ecosystem & Tools
                </h1>
                <p className="text-xl text-gray-500 max-w-3xl mx-auto">
                    A deep dive into the features that make React powerful and the tools developers use to build modern applications.
                </p>
            </div>

            {/* Core Features Section */}
            <div className="mb-20">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-4">Core React Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <FeatureCard
                        title="Components"
                        icon="🧩"
                        description="The building blocks of React. Sections of UI are encapsulated into reusable, independent pieces of code (like 'Navbar' or 'Button') that manage their own logic."
                    />
                    <FeatureCard
                        title="JSX"
                        icon="📝"
                        description="Syntax extension for JavaScript. It looks like HTML but comes with the full power of JavaScript, allowing you to write layout and logic together."
                    />
                    <FeatureCard
                        title="Virtual DOM"
                        icon="⚡"
                        description="React keeps a lightweight representation of the UI in memory and syncs it with the 'real' DOM. It only updates what changed, ensuring high speed."
                    />
                    <FeatureCard
                        title="Hooks"
                        icon="⚓"
                        description="Functions like useState and useEffect let you 'hook into' React features without writing classes. They simplify state management and side effects."
                    />
                    <FeatureCard
                        title="One-Way Data Flow"
                        icon="⬇️"
                        description="Data flows down from parent components to children via 'props'. This makes debugging easier as data changes are predictable and traceable."
                    />
                    <FeatureCard
                        title="Declarative UI"
                        icon="🗣️"
                        description="You describe what the UI should look like for a given state, and React figures out how to update the DOM to match it. No manual DOM manipulation!"
                    />
                </div>
            </div>

            {/* Tools & Ecosystem Section */}
            <div className="mb-20 bg-gray-50 rounded-3xl p-8 lg:p-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Tools & Programs We Use</h2>

                <div className="grid gap-8 lg:grid-cols-2">
                    <ToolSection title="Build Tools & Setup">
                        <ListItem name="Vite" description="Next-generation frontend tooling. It's extremely fast, offering instant server start and lightning-quick hot module replacement (HMR)." />
                        <ListItem name="Create React App (Legacy)" description="The old standard for setting up React. Now largely replaced by Vite and frameworks like Next.js." />
                        <ListItem name="Next.js" description="A full-stack React framework for production. Adds features like Server-Side Rendering (SSR) and Static Site Generation (SSG)." />
                    </ToolSection>

                    <ToolSection title="Development Utilities">
                        <ListItem name="React DevTools" description="Browser extension that lets you inspect the React component hierarchies, view props/state, and profile performance." />
                        <ListItem name="ESLint" description="A linter that finds and fixes problems in your JavaScript code, enforcing best practices and catching errors early." />
                        <ListItem name="Prettier" description="An opinionated code formatter. It ensures your code style is consistent, automatically formatting it on save." />
                    </ToolSection>

                    <ToolSection title="Essential Libraries">
                        <ListItem name="React Router" description="Standard routing library for React. Enables navigation between views in a SPA without refreshing the page." />
                        <ListItem name="Redux / Zustand" description="State management libraries for handling complex global state across your entire application." />
                        <ListItem name="Tailwind CSS" description="A utility-first CSS framework for rapidly building custom user interfaces directly in your markup." />
                    </ToolSection>

                    <ToolSection title="Testing">
                        <ListItem name="Jest" description="A delightful JavaScript Testing Framework with a focus on simplicity." />
                        <ListItem name="React Testing Library" description="Lightweight solution for testing React components. Encourages testing your app the way users use it." />
                    </ToolSection>
                </div>
            </div>

            {/* Call to Action */}
            <div className="text-center bg-[var(--color-primary)] rounded-3xl p-12 text-white">
                <h2 className="text-3xl font-bold mb-4">Ready to build?</h2>
                <p className="text-purple-100 mb-8 text-lg">You now have a solid understanding of the ecosystem powering this application.</p>
                <div className="flex justify-center gap-4">
                    <Link to="/">
                        <Button variant="secondary" className="bg-white text-[var(--color-primary)] hover:bg-gray-100">Back Home</Button>
                    </Link>
                    <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
                        <Button className="border-2 border-white bg-transparent hover:bg-white/10 text-white">Official Documentation</Button>
                    </a>
                </div>
            </div>
        </div>
    );
};

// Helper Components
const FeatureCard = ({ title, icon, description }) => (
    <Card className="p-6 hover:shadow-lg transition-shadow border-t-4 border-t-[var(--color-primary)]">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </Card>
);

const ToolSection = ({ title, children }) => (
    <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-xl font-bold text-[var(--color-primary)] mb-4">{title}</h3>
        <ul className="space-y-4">
            {children}
        </ul>
    </div>
);

const ListItem = ({ name, description }) => (
    <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
        <span className="font-bold text-gray-800 shrink-0">{name}:</span>
        <span className="text-gray-600 text-sm">{description}</span>
    </li>
);

export default LearnReact;
