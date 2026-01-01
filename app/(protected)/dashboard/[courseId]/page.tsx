'use client';

import { useState, use, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/hooks/useAuth';
import { usePlanner } from '@/lib/hooks/usePlanner';
import { useCourses } from '@/lib/hooks/useCourses';
import { useCourseStats } from '@/lib/hooks/useCourseStats';
import WeekSelector from '@/components/planner/WeekSelector';
import WeekProgress from '@/components/planner/WeekProgress';
import DayCard from '@/components/planner/DayCard';
import WeekManager from '@/components/planner/WeekManager';
import TemplateBrowser from '@/components/planner/TemplateBrowser';
import { ArrowLeft, LogOut, BookTemplate } from 'lucide-react';

type PageProps = {
  params: Promise<{ courseId: string }>;
};

type WeekData = {
  week_number: number;
  week_title: string;
  start_date: string;
  end_date: string;
};

export default function CourseDashboardPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const courseId = resolvedParams.courseId;
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { courses } = useCourses();
  const { refreshStats } = useCourseStats();
  const {
    weeks,
    loading,
    error,
    toggleTask,
    updateStudyHours,
    addTask,
    deleteTask,
    addWeek,
    deleteWeek,
    updateWeek,
    refetch,
  } = usePlanner(courseId);

  const [currentWeekId, setCurrentWeekId] = useState<string>('');
  const [showTemplateBrowser, setShowTemplateBrowser] = useState(false);

  const currentCourse = courses.find(c => c.id === courseId);

  // Set initial week when weeks load (only if not set)
  if (weeks.length > 0 && !currentWeekId) {
    setCurrentWeekId(weeks[0].id);
  }

  const currentWeek = weeks.find(w => w.id === currentWeekId);
  const dayLabels = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Wrapper functions to refresh stats after operations
  const handleAddWeek = async (data: WeekData) => {
    await addWeek(data);
    refreshStats();
  };

  const handleDeleteWeek = async (weekId: string) => {
    await deleteWeek(weekId);
    refreshStats();
  };

  const handleAddTask = async (dailyPlanId: string, taskTitle: string) => {
    console.log('handleAddTask called with:', { dailyPlanId, taskTitle });
    await addTask(dailyPlanId, taskTitle);
    refreshStats();
  };

  const handleDeleteTask = async (taskId: string) => {
    await deleteTask(taskId);
    refreshStats();
  };

  const handleToggleTask = async (taskId: string, completed: boolean) => {
    await toggleTask(taskId, completed);
    refreshStats();
  };

  const handleUpdateStudyHours = async (dailyPlanId: string, hours: number) => {
    await updateStudyHours(dailyPlanId, hours);
    refreshStats();
  };

  const handleUpdateWeek = async (
    weekId: string,
    updates: {
      week_title?: string;
      start_date?: string;
      end_date?: string;
    }
  ) => {
    await updateWeek(weekId, updates);
    refreshStats();
  };

  const handleTemplateImportSuccess = () => {
    refetch();
    refreshStats();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-800 mb-2">Loading your planner...</div>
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

  if (weeks.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white border-2 border-gray-300 p-8 text-center">
            <button
              onClick={() => router.push('/dashboard')}
              className="flex items-center gap-2 mb-6 px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="font-semibold">Back to Courses</span>
            </button>
            
            <div 
              className="text-white px-6 py-3 inline-block font-bold text-xl mb-6"
              style={{ backgroundColor: currentCourse?.color || '#3B82F6' }}
            >
              {currentCourse?.course_name || 'Course'}
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">No Weeks Yet!</h1>
            <p className="text-gray-600 mb-8">Get started by creating your own weeks or importing a pre-made template.</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
              <button
                onClick={() => setShowTemplateBrowser(true)}
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded border-2 border-purple-600 font-semibold hover:bg-purple-700 transition-colors"
              >
                <BookTemplate className="w-5 h-5" />
                Browse Templates
              </button>
              
              <div className="text-gray-500 font-semibold">OR</div>
              
              <WeekManager onAddWeek={handleAddWeek} nextWeekNumber={1} />
            </div>
          </div>
        </div>

        {showTemplateBrowser && (
          <TemplateBrowser
            courseId={courseId}
            onImportSuccess={handleTemplateImportSuccess}
            onClose={() => setShowTemplateBrowser(false)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white border-2 border-gray-300 p-4 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/dashboard')}
                className="p-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
                title="Back to Courses"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            </div>
            <div className="flex items-center gap-4">
              <div 
                className="text-white px-4 py-2 rounded font-bold"
                style={{ backgroundColor: currentCourse?.color || '#3B82F6' }}
              >
                Studify
              </div>
              <button
                onClick={signOut}
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="font-semibold">Logout</span>
              </button>
            </div>
          </div>

          {/* Week Selector */}
          <div className="mb-4 flex items-center gap-4 flex-wrap">
            <WeekSelector
              weeks={weeks}
              currentWeekId={currentWeekId}
              onWeekChange={setCurrentWeekId}
              onDeleteWeek={handleDeleteWeek}
              onUpdateWeek={handleUpdateWeek}
            />
            <WeekManager 
              onAddWeek={handleAddWeek} 
              nextWeekNumber={weeks.length > 0 ? Math.max(...weeks.map(w => w.week_number)) + 1 : 1}
              lastWeekEndDate={weeks.length > 0 ? weeks[weeks.length - 1].end_date : undefined}
            />
          </div>

          {/* Weekly Progress */}
          {currentWeek && <WeekProgress week={currentWeek} />}
        </div>

        {/* Daily Cards Grid */}
        {currentWeek && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
            {currentWeek.daily_plans.map((dailyPlan, index) => {
              console.log(`Rendering ${dayLabels[index]}:`, {
                dailyPlanId: dailyPlan.id,
                dayOfWeek: dailyPlan.day_of_week,
                taskCount: dailyPlan.tasks.length
              });
              
              return (
                <DayCard
                  key={dailyPlan.id}
                  dailyPlan={dailyPlan}
                  dayLabel={dayLabels[index]}
                  dateRange={`${new Date(currentWeek.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${new Date(currentWeek.end_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
                  onToggleTask={handleToggleTask}
                  onUpdateHours={(hours) => {
                    console.log(`Updating hours for ${dayLabels[index]}:`, { dailyPlanId: dailyPlan.id, hours });
                    handleUpdateStudyHours(dailyPlan.id, hours);
                  }}
                  onAddTask={async (taskTitle) => {
                    console.log(`Adding task to ${dayLabels[index]}:`, { 
                      dailyPlanId: dailyPlan.id, 
                      dayOfWeek: dailyPlan.day_of_week,
                      taskTitle 
                    });
                    return await handleAddTask(dailyPlan.id, taskTitle);
                  }}
                  onDeleteTask={handleDeleteTask}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}