import { Word } from '../models/Word';
import axiosService from './axiosService';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const orthographeService = {
    getWords: async (): Promise<Word[]> => {
        const response = await axiosService.get(`${API_URL}/spelling-words/`);
        return response.data as Word[];
    }
}