import React from 'react';

/**
 * Premium Button Component
 * Supported variants: 'primary', 'secondary', 'glass', 'outline'
 */
const Button = ({
    children,
    variant = 'primary',
    className = '',
    ...props
}) => {
    const baseStyles = "relative px-6 py-3 rounded-2xl font-semibold transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "text-white bg-linear-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-500 hover:via-purple-500 hover:to-indigo-500 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 border border-white/10",
        secondary: "text-white bg-gray-800/80 hover:bg-gray-700/80 backdrop-blur-md border border-white/10 shadow-lg",
        glass: "text-white bg-white/10 hover:bg-white/20 backdrop-blur-lg border border-white/20 shadow-xl",
        outline: "text-white bg-transparent border-2 border-white/20 hover:border-white/40 hover:bg-white/5",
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
