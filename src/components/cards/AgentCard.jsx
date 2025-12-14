import React from 'react';
import { Link } from 'react-router-dom';

const AgentCard = ({ agent }) => {
    return (
        <Link
            to={`/agents/${agent.uuid}`}
            className="group bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-red-500 transition-all duration-300 hover:shadow-lg hover:shadow-red-900/20 hover:-translate-y-1"
        >
            <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-b from-gray-800 to-gray-900">
                <img
                    src={agent.fullPortrait || agent.displayIcon}
                    alt={agent.displayName}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 p-4 w-full">
                    <h3 className="text-2xl font-bold text-white uppercase tracking-wider">{agent.displayName}</h3>
                    <p className="text-red-400 text-sm font-medium">{agent.role?.displayName}</p>
                </div>
            </div>
        </Link>
    );
};

export default AgentCard;

