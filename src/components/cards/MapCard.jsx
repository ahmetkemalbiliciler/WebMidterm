import React from 'react';

const MapCard = ({ map }) => {
    return (
        <div className="group relative rounded-2xl overflow-hidden border border-gray-800 hover:border-red-500 transition-all duration-300 shadow-xl">
            <div className="aspect-video relative">
                <img
                    src={map.splash}
                    alt={map.displayName}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>

                <div className="absolute bottom-0 left-0 p-6 w-full">
                    <h3 className="text-3xl font-black text-white uppercase tracking-wider mb-2 drop-shadow-lg">
                        {map.displayName}
                    </h3>
                    <p className="text-gray-300 line-clamp-2 drop-shadow-md">{map.coordinates}</p>
                </div>
            </div>
            {map.displayIcon && (
                <div className="absolute top-4 right-4 w-24 h-24 bg-black/50 backdrop-blur-sm rounded-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/10">
                    <img src={map.displayIcon} alt={`${map.displayName} layout`} className="w-full h-full object-contain" />
                </div>
            )}
        </div>
    );
};

export default MapCard;

