'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/hooks/useAuth';
import { useCourses } from '@/lib/hooks/useCourses';
import { useCourseStats } from '@/lib/hooks/useCourseStats';
import CourseCard from '@/components/courses/CourseCard';
import AddCourseForm from '@/components/courses/AddCourseForm';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { LogOut, Archive } from 'lucide-react';

type CourseData = {
  course_name: string;
  course_code?: string;
  color?: string;
  description?: string;
};

export default function CoursesPage() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const {
    courses,
    loading: coursesLoading,
    error: coursesError,
    addCourse,
    deleteCourse,
    archiveCourse,
    unarchiveCourse,
  } = useCourses();
  
  const { 
    getStatsForCourse, 
    loading: statsLoading,
    error: statsError,
    refreshStats 
  } = useCourseStats();

  const [showArchived, setShowArchived] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ courseId: string; courseName: string } | null>(null);

  // Get user's display name
  const getUserDisplayName = () => {
    if (!user) return '';
    
    // Try to get name from user metadata
    const metadata = user.user_metadata;
    if (metadata?.full_name) return metadata.full_name;
    if (metadata?.name) return metadata.name;
    
    // Fallback to email username
    if (user.email) {
      return user.email.split('@')[0];
    }
    
    return 'User';
  };

  const displayName = getUserDisplayName();

  const activeCourses = courses.filter(c => !c.is_archived);
  const archivedCourses = courses.filter(c => c.is_archived);
  const displayCourses = showArchived ? archivedCourses : activeCourses;

  const loading = coursesLoading || statsLoading;
  const error = coursesError || statsError;

  const handleCourseClick = (courseId: string) => {
    router.push(`/dashboard/${courseId}`);
  };

  const handleDeleteClick = (courseId: string, courseName: string) => {
    setDeleteConfirm({ courseId, courseName });
  };

  const handleConfirmDelete = async () => {
    if (deleteConfirm) {
      await deleteCourse(deleteConfirm.courseId);
      refreshStats();
      setDeleteConfirm(null);
    }
  };

  const handleAddCourse = async (data: CourseData) => {
    await addCourse(data);
    refreshStats();
  };

  const handleArchiveCourse = async (courseId: string) => {
    await archiveCourse(courseId);
    refreshStats();
  };

  const handleUnarchiveCourse = async (courseId: string) => {
    await unarchiveCourse(courseId);
    refreshStats();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-800 mb-2">Loading your courses...</div>
          <div className="text-gray-600">Please wait</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-red-100 border-2 border-red-300 p-8 max-w-md">
          <h2 className="text-xl font-bold text-red-800 mb-2">Error</h2>
          <p className="text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white border-2 border-gray-300 p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">My Courses</h1>
              <p className="text-sm text-gray-600">Welcome back, {displayName}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 text-white px-4 py-2 rounded font-bold">
                Studify
              </div>
              {archivedCourses.length > 0 && (
                <button
                  onClick={() => setShowArchived(!showArchived)}
                  className={`flex items-center gap-2 px-4 py-2 rounded font-semibold transition-colors ${
                    showArchived
                      ? 'bg-yellow-600 text-white hover:bg-yellow-700'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <Archive className="w-4 h-4" />
                  <span>{showArchived ? 'Show Active' : 'Show Archived'}</span>
                </button>
              )}
              <button
                onClick={signOut}
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="font-semibold">Logout</span>
              </button>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        {displayCourses.length === 0 && !showArchived ? (
          <div className="bg-white border-2 border-gray-300 p-8 text-center mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Welcome to Studify!</h2>
            <p className="text-gray-600 mb-4">
              Get started by creating your first course. You can add study weeks, tasks, and track your progress.
            </p>
          </div>
        ) : displayCourses.length === 0 && showArchived ? (
          <div className="bg-white border-2 border-gray-300 p-8 text-center mb-6">
            <p className="text-gray-600">No archived courses yet.</p>
          </div>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayCourses.map((course) => {
            const stats = getStatsForCourse(course.id);
            return (
              <CourseCard
                key={course.id}
                course={course}
                weekCount={stats.weekCount}
                totalTasks={stats.totalTasks}
                completedTasks={stats.completedTasks}
                onClick={() => handleCourseClick(course.id)}
                onArchive={!showArchived ? () => handleArchiveCourse(course.id) : undefined}
                onUnarchive={showArchived ? () => handleUnarchiveCourse(course.id) : undefined}
                onDelete={() => handleDeleteClick(course.id, course.course_name)}
              />
            );
          })}
          
          {!showArchived && <AddCourseForm onAddCourse={handleAddCourse} />}
        </div>
      </div>

      <ConfirmDialog
        isOpen={!!deleteConfirm}
        title="Delete Course"
        message={`Delete "${deleteConfirm?.courseName}"? This will permanently delete all weeks, tasks, and study data for this course. This action cannot be undone.`}
        confirmText="Delete Course"
        cancelText="Cancel"
        type="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirm(null)}
      />
    </div>
  );
}