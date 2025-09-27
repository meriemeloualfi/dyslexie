import axiosService from "./axiosService";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Content Management
export const contentService = {
  // Stories
  createStory: (data: { title: string; content: string; level: number }) => 
    axiosService.post(`${API_URL}/stories/`, data),
  
  updateStory: (id: string, data: { title?: string; content?: string; level?: number }) =>
    axiosService.put(`${API_URL}/stories/${id}/`, data),
  
  deleteStory: (id: string) =>
    axiosService.delete(`${API_URL}/stories/${id}/`),
  
  getStories: () =>
    axiosService.get(`${API_URL}/stories/`),

  // Games
  createGame: (data: { title: string; pairs: any[] }) =>
    axiosService.post(`${API_URL}/games/`, data),
  
  updateGame: (id: string, data: { title?: string; description?: string; type?: string; content?: any }) =>
    axiosService.put(`${API_URL}/games/${id}/`, data),
  
  deleteGame: (id: string) =>
    axiosService.delete(`${API_URL}/games/${id}/`),
  
  getGames: () =>
    axiosService.get(`${API_URL}/games/`),

  // Spelling Words
  createSpellingWord: (data: { term: string; description: string; }) =>
    axiosService.post(`${API_URL}/spelling-words/`, data),
  
  updateSpellingWord: (id: string, data: { term?: string; description?: string;}) =>
    axiosService.put(`${API_URL}/spelling-words/${id}/`, data),
  
  deleteSpellingWord: (id: string) =>
    axiosService.delete(`${API_URL}/spelling-words/${id}/`),
  
  getSpellingWords: () =>
    axiosService.get(`${API_URL}/spelling-words/`),
};

// Student Progress
export const progressService = {
  getStudentProgress: (studentId: string) =>
    axiosService.get(`${API_URL}/progress/${studentId}/`),
  
  getAllStudentsProgress: () =>
    axiosService.get(`${API_URL}/all-students-progress/`),
  
  getAllStudentsProgressByTeacher: (teacherId: string) =>
    axiosService.get(`${API_URL}/users/progress/${teacherId}/`),
  
};

// User Management
export const userService = {
  getUsers: () =>
    axiosService.get(`${API_URL}/users/list/`),

  getStudents: () =>
    axiosService.get(`${API_URL}/users/students/`),
  
  createUser: (data: { email: string; password: string; role: string; username: string }) =>
    axiosService.post(`${API_URL}/users/create/`, data),
  
  updateUser: (id: string, data: { email?: string; role?: string; name?: string }) =>
    axiosService.put(`${API_URL}/users/${id}/`, data),
  
  deleteUser: (id: string) =>
    axiosService.delete(`${API_URL}/users/students/${id}/`),

  patchUser: (id: string, data: { email?: string; role?: string; name?: string; password?: string }) =>
    axiosService.patch(`${API_URL}/users/${id}/`, data),
};

// Admin Dashboard Stats
export const dashboardService = {
  getStats: () =>
    axiosService.get(`${API_URL}/dashboard/stats/`),
  
  getRecentActivity: () =>
    axiosService.get(`${API_URL}/dashboard/activity/`),
}; 