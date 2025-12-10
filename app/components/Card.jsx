import React from 'react';

/**
 * Glassmorphic Card Component
 */
const Card = ({ children, className = '' }) => {
    return (
        <div className={`relative overflow-hidden bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-3xl ${className}`}>
            {/* Subtle shine effect overlay */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/5 to-transparent opacity-50" />

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

export default Card;
