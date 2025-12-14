import axios from 'axios';

const BASE_URL = 'https://valorant-api.com/v1';

const api = axios.create({
    baseURL: BASE_URL,
});

export const getAgents = async () => {
    try {
        const response = await api.get('/agents?isPlayableCharacter=true');
        return response.data.data;
    } catch (error) {
        console.error('Error fetching agents:', error);
        throw error;
    }
};

export const getAgentById = async (uuid) => {
    try {
        const response = await api.get(`/agents/${uuid}`);
        return response.data.data;
    } catch (error) {
        console.error(`Error fetching agent ${uuid}:`, error);
        throw error;
    }
};

export const getWeapons = async () => {
    try {
        const response = await api.get('/weapons');
        return response.data.data;
    } catch (error) {
        console.error('Error fetching weapons:', error);
        throw error;
    }
};

export const getMaps = async () => {
    try {
        const response = await api.get('/maps');
        return response.data.data;
    } catch (error) {
        console.error('Error fetching maps:', error);
        throw error;
    }
};

export default api;
