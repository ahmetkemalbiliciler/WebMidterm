import React, { useEffect, useState } from 'react';
import { getMaps } from '../services/api';
import Loader from '../components/Loader';
import Error from '../components/Error';
import { MapCard } from '../components/cards';

const Maps = () => {
    const [maps, setMaps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMaps = async () => {
            try {
                const data = await getMaps();
                setMaps(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMaps();
    }, []);

    if (loading) return <Loader />;
    if (error) return <Error message={error} />;

    return (
        <div>
            <h1 className="text-4xl font-bold text-white mb-8">Maps</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {maps.map((map) => (
                    <MapCard key={map.uuid} map={map} />
                ))}
            </div>
        </div>
    );
};

export default Maps;
