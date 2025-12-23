import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = 'inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';

    const variants = {
        primary: 'bg-[var(--color-primary)] text-white hover:opacity-90 shadow-lg shadow-purple-500/20 active:scale-95',
        secondary: 'bg-[var(--color-secondary)] text-gray-900 hover:opacity-90 active:scale-95',
        outline: 'border-2 border-gray-200 text-gray-700 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] bg-transparent',
        ghost: 'text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800'
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
