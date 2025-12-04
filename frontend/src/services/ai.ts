import axios from 'axios';

const API_URL = 'http://localhost:8000/api/ai';

export const aiService = {
    chat: async (message: string) => {
        const response = await axios.post(`${API_URL}/chat`, { message });
        return response.data.response;
    },

    ingest: async () => {
        const response = await axios.post(`${API_URL}/ingest`);
        return response.data;
    }
};
