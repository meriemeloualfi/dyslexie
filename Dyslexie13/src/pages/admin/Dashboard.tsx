import { useEffect, useState } from 'react';
import { dashboardService } from '../../services/adminService';
import { Link } from 'react-router-dom';

interface DashboardStats {
  totalStudents: number;
  totalStories: number;
  totalGames: number;
  totalSpellingWords: number;
  activeUsers: number;
}

interface RecentActivity {
  id: string;
  type: string;
  description: string;
  timestamp: string;
  user: string;
}

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">Tableau de bord</h1>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Link to="/admin/stories" className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 text-2xl">📚</div>
              <div className="ml-5 w-0 flex-1">
                <p className="text-sm font-medium text-gray-500 truncate">Histoires</p>
              </div>
            </div>
          </div>
        </Link>

        <Link to="/admin/games" className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 text-2xl">🎮</div>
              <div className="ml-5 w-0 flex-1">
                <p className="text-sm font-medium text-gray-500 truncate">Jeux</p>
              </div>
            </div>
          </div>
        </Link>

        <Link to="/admin/spelling" className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 text-2xl">✍️</div>
              <div className="ml-5 w-0 flex-1">
                <p className="text-sm font-medium text-gray-500 truncate">Mots d'orthographe</p>
              </div>
            </div>
          </div>
        </Link>

        <Link to="/admin/students" className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 text-2xl">👥</div>
              <div className="ml-5 w-0 flex-1">
                <p className="text-sm font-medium text-gray-500 truncate">Élèves</p>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard; 