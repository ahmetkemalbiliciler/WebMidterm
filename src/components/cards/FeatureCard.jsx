import React from 'react';
import { Link } from 'react-router-dom';

const FeatureCard = ({ to, icon: Icon, title, description }) => {
    return (
        <Link to={to} className="group">
            <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-red-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-900/20 h-full">
                <div className="bg-red-500/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                    <Icon className="h-8 w-8 text-red-500" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-3">{title}</h2>
                <p className="text-gray-400">{description}</p>
            </div>
        </Link>
    );
};

export default FeatureCard;

