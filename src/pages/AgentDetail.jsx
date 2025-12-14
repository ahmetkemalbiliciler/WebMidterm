import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getAgentById } from '../services/api';
import Loader from '../components/Loader';
import Error from '../components/Error';

const AgentDetail = () => {
    const { id } = useParams();
    const [agent, setAgent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAgent = async () => {
            try {
                const data = await getAgentById(id);
                setAgent(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAgent();
    }, [id]);

    if (loading) return <Loader />;
    if (error) return <Error message={error} />;
    if (!agent) return <Error message="Agent not found" />;

    return (
        <div className="animate-in fade-in duration-500">
            <Link to="/agents" className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition-colors">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Agents
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-purple-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                    <div className="relative bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 shadow-2xl">
                        <img
                            src={agent.fullPortrait || agent.displayIcon}
                            alt={agent.displayName}
                            className="w-full h-auto object-cover transform transition-transform duration-700 hover:scale-105"
                        />
                    </div>
                </div>

                <div className="space-y-8">
                    <div>
                        <h1 className="text-6xl font-black text-white uppercase tracking-tighter mb-2">{agent.displayName}</h1>
                        <div className="flex items-center space-x-3">
                            {agent.role && (
                                <div className="flex items-center bg-gray-800 px-3 py-1 rounded-full border border-gray-700">
                                    <img src={agent.role.displayIcon} alt={agent.role.displayName} className="h-5 w-5 mr-2" />
                                    <span className="text-gray-300 font-medium">{agent.role.displayName}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    <p className="text-lg text-gray-300 leading-relaxed border-l-4 border-red-500 pl-4">
                        {agent.description}
                    </p>

                    <div>
                        <h2 className="text-2xl font-bold text-white mb-6 border-b border-gray-800 pb-2">Abilities</h2>
                        <div className="space-y-6">
                            {agent.abilities.map((ability) => (
                                <div key={ability.slot} className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-gray-700 transition-colors">
                                    <div className="flex items-start gap-4">
                                        {ability.displayIcon && (
                                            <div className="bg-gray-800 p-2 rounded-lg shrink-0">
                                                <img src={ability.displayIcon} alt={ability.displayName} className="h-10 w-10" />
                                            </div>
                                        )}
                                        <div>
                                            <h3 className="text-xl font-bold text-white mb-1">{ability.displayName}</h3>
                                            <p className="text-gray-400 text-sm leading-relaxed">{ability.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AgentDetail;
