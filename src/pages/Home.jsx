import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Crosshair, Map } from 'lucide-react';
import { FeatureCard } from '../components/cards';

const Home = () => {
    return (
        <div className="space-y-12">
            <section className="text-center py-20 relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-900/20 to-gray-900/50 border border-red-900/30">
                <div className="absolute inset-0 bg-[url('https://media.valorant-api.com/agents/e370fa57-4757-3604-3648-499e1f642d3f/background.png')] opacity-10 bg-cover bg-center"></div>
                <div className="relative z-10">
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white mb-6">
                        VALORANT <span className="text-red-500">WIKI</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 px-4">
                        Explore the universe of Valorant. Discover detailed information about Agents, Weapons, and Maps.
                    </p>
                    <Link
                        to="/agents"
                        className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg shadow-red-900/50"
                    >
                        Explore Agents
                    </Link>
                </div>
            </section>

            <section className="grid md:grid-cols-3 gap-8">
                <FeatureCard
                    to="/agents"
                    icon={Users}
                    title="Agents"
                    description="Meet the cast. View abilities, roles, and biographies of all playable characters."
                />
                <FeatureCard
                    to="/weapons"
                    icon={Crosshair}
                    title="Weapons"
                    description="Arm yourself. Check out stats, skins, and details for every gun in the game."
                />
                <FeatureCard
                    to="/maps"
                    icon={Map}
                    title="Maps"
                    description="Know your ground. Explore layouts and callouts for all competitive maps."
                />
            </section>
        </div>
    );
};

export default Home;
