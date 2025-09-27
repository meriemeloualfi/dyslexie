import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ReadingPage from './pages/ReadingPage';
import SpellingExercisePage from './pages/SpellingExercisePage';
import WordGamePage from './pages/WordGamePage';
import SettingsPage from './pages/SettingsPage';
import LoginPage from './pages/LoginPage';
import { AppProvider } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import ProtectedAdminRoute from './guards/ProtectedAdminRoute';
import ProtectedStudentRoute from './guards/ProtectedStudentRoute';
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import Stories from './pages/admin/Stories';
import Games from './pages/admin/Games';
import Spelling from './pages/admin/Spelling';
import Students from './pages/admin/Students';
import Users from './pages/admin/Users';
import ProtectedTeacherRoute from './guards/protectedTeacherRoutes';

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<Layout><HomePage /></Layout>} />

            {/* Protected Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedAdminRoute>
                  <AdminLayout>
                    <Dashboard />
                  </AdminLayout>
                </ProtectedAdminRoute>
              }
            />
            <Route
              path="/admin/stories"
              element={
                <ProtectedAdminRoute>
                  <AdminLayout>
                    <Stories />
                  </AdminLayout>
                </ProtectedAdminRoute>
              }
            />
            <Route
              path="/admin/games"
              element={
                <ProtectedAdminRoute>
                  <AdminLayout>
                    <Games />
                  </AdminLayout>
                </ProtectedAdminRoute>
              }
            />
            <Route
              path="/admin/spelling"
              element={
                <ProtectedAdminRoute>
                  <AdminLayout>
                    <Spelling />
                  </AdminLayout>
                </ProtectedAdminRoute>
              }
            />
            <Route
              path="/admin/students"
              element={
                <ProtectedAdminRoute>
                  <AdminLayout>
                    <Students />
                  </AdminLayout>
                </ProtectedAdminRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedAdminRoute>
                  <AdminLayout>
                    <Users />
                  </AdminLayout>
                </ProtectedAdminRoute>
              }
            />

            {/* Protected Student Routes */}
            <Route
              path="/reading"
              element={
                <ProtectedStudentRoute>
                  <Layout>
                    <ReadingPage />
                  </Layout>
                </ProtectedStudentRoute>
              }
            />
            <Route
              path="/spelling"
              element={
                <ProtectedStudentRoute>
                  <Layout>
                    <SpellingExercisePage />
                  </Layout>
                </ProtectedStudentRoute>
              }
            />
            <Route
              path="/word-game"
              element={
                <ProtectedStudentRoute>
                  <Layout>
                    <WordGamePage />
                  </Layout>
                </ProtectedStudentRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedStudentRoute>
                  <Layout>
                    <SettingsPage />
                  </Layout>
                </ProtectedStudentRoute>
              }
            />
            <Route
              path="/progress"
              element={
                <ProtectedTeacherRoute>
                  <Layout>
                    <Students />
                  </Layout>
                </ProtectedTeacherRoute>
              }
            />
             <Route
              path="/teacher/stories"
              element={
                <ProtectedTeacherRoute>
                  <Layout>
                    <Stories />
                  </Layout>
                </ProtectedTeacherRoute>
              }
            />
            <Route
              path="/teacher/games"
              element={
                <ProtectedTeacherRoute>
                  <Layout>
                    <Games />
                  </Layout>
                </ProtectedTeacherRoute>
              }
            />
            <Route
              path="/teacher/spelling"
              element={
                <ProtectedTeacherRoute>
                  <Layout>
                    <Spelling />
                  </Layout>
                </ProtectedTeacherRoute>
              }
            />
          </Routes>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;