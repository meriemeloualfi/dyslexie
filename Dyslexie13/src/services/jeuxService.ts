import { Game } from "../models/Game";
import axiosService from "./axiosService";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const jeuxService = {
    getGames: async (): Promise<Game[]> => {
        const response = await axiosService.get(`${API_URL}/games/`);
        return response.data as Game[];
    }
}

export default jeuxService;