import React, { useEffect, useState } from 'react';
import { getWeapons } from '../services/api';
import Loader from '../components/Loader';
import Error from '../components/Error';
import { WeaponCard } from '../components/cards';

const Weapons = () => {
    const [weapons, setWeapons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchWeapons = async () => {
            try {
                const data = await getWeapons();
                setWeapons(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchWeapons();
    }, []);

    if (loading) return <Loader />;
    if (error) return <Error message={error} />;

    return (
        <div>
            <h1 className="text-4xl font-bold text-white mb-8">Weapons</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {weapons.map((weapon) => (
                    <WeaponCard key={weapon.uuid} weapon={weapon} />
                ))}
            </div>
        </div>
    );
};

export default Weapons;
