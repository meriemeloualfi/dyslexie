import { useState, useEffect } from "react";
import { progressService } from "../../services/adminService";
import { useAuth } from "../../context/AuthContext";

interface StudentProgress {
  student_id: string;
  student_name: string;
  total_points: number;
}

interface ProgressResponse {
  students_progress: StudentProgress[];
  average_points: number;
}

const Students = () => {
  const [students, setStudents] = useState<StudentProgress[]>([]);
  const [avg, setAvg] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setError(null);
      let response;
      if (user?.role === 'teacher') {
        response = await progressService.getAllStudentsProgressByTeacher(user.id);
        console.log('Teacher API Response:', response);
        const data = response.data as ProgressResponse;
        setStudents(data?.students_progress || []);
        setAvg(data?.average_points || 0);
      } else {
        response = await progressService.getAllStudentsProgress();
        console.log('Admin API Response:', response);
        const data = response.data as ProgressResponse;
        console.log('Parsed Data:', data);
        console.log('Students Progress:', data?.students_progress);
        setStudents(data?.students_progress || []);
        setAvg(data?.average_points || 0);
      }
    } catch (error) {
      console.error("Error fetching student progress:", error);
      setError("Erreur lors du chargement des données");
      setStudents([]);
      setAvg(0);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  console.log('Current students state:', students);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Progression des élèves</h1>
        <div className="text-lg font-medium text-indigo-600">
          Moyenne: {avg} points
        </div>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Liste des élèves</h3>
        </div>
        <div className="border-t border-gray-200">
          {!students || students.length === 0 ? (
            <div className="px-4 py-5 text-center text-gray-500">
              Aucun élève trouvé
            </div>
          ) : (
            <ul className="divide-y divide-gray-200">
              {students.map((student) => (
                <li key={student.student_id} className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">{student.student_name}</h4>
                      <p className="mt-1 text-sm text-gray-500">
                        Points: {student.total_points}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Students;
