import React from 'react';

const WeaponCard = ({ weapon }) => {
    return (
        <div className="group bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-red-500 transition-all duration-300 hover:shadow-lg hover:shadow-red-900/20">
            <div className="h-32 flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 bg-red-500/5 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img
                    src={weapon.displayIcon}
                    alt={weapon.displayName}
                    className="max-h-full max-w-full object-contain drop-shadow-lg transform transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-2"
                />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{weapon.displayName}</h3>
            <div className="flex justify-between items-center text-sm text-gray-400 border-t border-gray-800 pt-4 mt-4">
                <span>{weapon.shopData?.category || 'Melee'}</span>
                {weapon.shopData?.cost !== undefined && (
                    <span className="font-mono text-red-400">{weapon.shopData.cost} Credits</span>
                )}
            </div>
            {weapon.weaponStats && (
                <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-gray-500 text-center">
                    <div className="bg-gray-800 rounded p-1">
                        <div className="font-bold text-gray-300">{weapon.weaponStats.fireRate}</div>
                        <div>Fire Rate</div>
                    </div>
                    <div className="bg-gray-800 rounded p-1">
                        <div className="font-bold text-gray-300">{weapon.weaponStats.magazineSize}</div>
                        <div>Mag Size</div>
                    </div>
                    <div className="bg-gray-800 rounded p-1">
                        <div className="font-bold text-gray-300">{weapon.weaponStats.equipTimeSeconds}s</div>
                        <div>Equip</div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WeaponCard;

