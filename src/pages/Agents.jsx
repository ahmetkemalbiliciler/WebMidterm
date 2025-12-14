import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { getAgents } from "../services/api";
import Loader from "../components/Loader";
import Error from "../components/Error";
import { AgentCard } from "../components/cards";

const Agents = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const data = await getAgents();

        setAgents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAgents();
  }, []);

  const roles = [
    "All",
    ...new Set(agents.map((agent) => agent.role?.displayName).filter(Boolean)),
  ];

  const filteredAgents = agents.filter((agent) => {
    const matchesSearch = agent.displayName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesRole =
      roleFilter === "All" || agent.role?.displayName === roleFilter;
    return matchesSearch && matchesRole;
  });

  if (loading) return <Loader />;
  if (error) return <Error message={error} />;

  return (
    <div>
      <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-4xl font-bold text-white">Agents</h1>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search agents..."
              className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 w-full sm:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAgents.map((agent) => (
          <AgentCard key={agent.uuid} agent={agent} />
        ))}
      </div>

      {filteredAgents.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          <p className="text-xl">No agents found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Agents;
