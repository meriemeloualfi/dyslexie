import axiosService from "./axiosService";
import AES from 'crypto-js/aes';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';


export const progressService = {
    sendProgress: async (type: string) => {
        axiosService.post(`${API_URL}/progress/submit/`, {
            type
        })

    }
}