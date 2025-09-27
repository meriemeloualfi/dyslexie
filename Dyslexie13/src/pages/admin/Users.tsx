import { useState, useEffect } from 'react';
import { userService } from '../../services/adminService';

interface User {
  id: string;
  email: string;
  username: string;
  role: string;
  teacher?: number;
}

interface Teacher {
  id: number;
  username: string;
  email: string;
}

interface CreateUserData {
  email: string;
  username: string;
  role: string;
  password: string;
  teacher?: number;
}

interface UpdateUserData {
  email?: string;
  username?: string;
  role?: string;
  password?: string;
  teacher?: number;
}

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    role: 'student',
    password: '',
    teacher: ''
  });

  const roles = [
    { id: 'admin', label: 'Administrateur' },
    { id: 'teacher', label: 'Enseignant' },
    { id: 'student', label: 'Élève' }
  ];

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await userService.getUsers();
      const allUsers = response.data as User[];
      setUsers(allUsers);
      // Filter teachers for the dropdown
      const teacherUsers = allUsers.filter(user => user.role === 'teacher');
      setTeachers(teacherUsers.map(teacher => ({
        id: parseInt(teacher.id),
        username: teacher.username,
        email: teacher.email
      })));
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingUser) {
        const updateData: UpdateUserData = {
          email: formData.email,
          username: formData.username,
          role: formData.role,
          teacher: formData.role === 'student' && formData.teacher ? parseInt(formData.teacher) : undefined
        };
        
        if (formData.password) {
          updateData.password = formData.password;
        }
        
        await userService.patchUser(editingUser.id, updateData);
      } else {
        const createData: CreateUserData = {
          email: formData.email,
          username: formData.username,
          role: formData.role,
          password: formData.password,
          teacher: formData.role === 'student' && formData.teacher ? parseInt(formData.teacher) : undefined
        };
        
        await userService.createUser(createData);
      }
      fetchUsers();
      resetForm();
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({
      email: user.email,
      username: user.username,
      role: user.role,
      password: '', // Don't show password when editing
      teacher: user.teacher?.toString() || ''
    });
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      try {
        await userService.deleteUser(id);
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  const handleUpdatePassword = async (id: string) => {
    const newPassword = window.prompt('Entrez le nouveau mot de passe :');
    if (newPassword) {
      try {
        await userService.patchUser(id, { password: newPassword });
        alert('Le mot de passe a été mis à jour avec succès.');
      } catch (error) {
        console.error('Error updating password:', error);
      }
    }
  };

  const resetForm = () => {
    setEditingUser(null);
    setFormData({
      email: '',
      username: '',
      role: 'student',
      password: '',
      teacher: ''
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Gestion des utilisateurs</h1>
        <button
          onClick={resetForm}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
        >
          Nouvel utilisateur
        </button>
      </div>

      {/* User Form */}
      <div className="bg-white shadow rounded-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              type="text"
              id="name"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-700">
              Rôle
            </label>
            <select
              id="role"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.label}
                </option>
              ))}
            </select>
          </div>

          {formData.role === 'student' && (
            <div>
              <label htmlFor="teacher" className="block text-sm font-medium text-gray-700">
                Enseignant
              </label>
              <select
                id="teacher"
                value={formData.teacher}
                onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                required
              >
                <option value="">Sélectionner un enseignant</option>
                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.username} ({teacher.email})
                  </option>
                ))}
              </select>
            </div>
          )}

          {!editingUser && (
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Mot de passe
              </label>
              <input
                type="password"
                id="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                required={!editingUser}
              />
            </div>
          )}

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              {editingUser ? 'Mettre à jour' : 'Créer'}
            </button>
          </div>
        </form>
      </div>

      {/* Users List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Liste des utilisateurs</h3>
        </div>
        <div className="border-t border-gray-200">
          <ul className="divide-y divide-gray-200">
            {users.map((user) => (
              <li key={user.id} className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">{user.username}</h4>
                    <p className="mt-1 text-sm text-gray-500">{user.email}</p>
                    <p className="mt-1 text-sm text-gray-500">
                      Rôle: {roles.find(r => r.id === user.role)?.label}
                    </p>
                    {user.role === 'student' && user.teacher && (
                      <p className="mt-1 text-sm text-gray-500">
                        Enseignant: {teachers.find(t => t.id === user.teacher)?.username}
                      </p>
                    )}
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleEdit(user)}
                      className="text-indigo-600 hover:text-indigo-900"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleUpdatePassword(user.id)}
                      className="text-yellow-600 hover:text-yellow-900"
                    >
                      Changer mot de passe
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Users; 