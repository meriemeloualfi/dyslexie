import axiosService from './axiosService';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const lecturesService = {
    getLectures: async () => {
        const response = await axiosService.get(`${API_URL}/stories/`);
        return response.data;
    }
}