import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from './useAuth';

export type CourseStats = {
  courseId: string;
  weekCount: number;
  totalTasks: number;
  completedTasks: number;
  totalStudyHours: number;
};

type Course = {
  id: string;
};

type Task = {
  id: string;
  completed: boolean;
};

type DailyPlan = {
  id: string;
  study_hours: number;
  tasks: Task[];
};

type StudyWeek = {
  id: string;
  course_id: string;
  daily_plans: DailyPlan[];
};

export function useCourseStats() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Map<string, CourseStats>>(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCourseStats = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const supabase = createClient();

      // Fetch all courses for the user
      const { data: courses, error: coursesError } = await supabase
        .from('courses')
        .select('id')
        .eq('user_id', user.id);

      if (coursesError) throw coursesError;

      if (!courses || courses.length === 0) {
        setStats(new Map());
        setLoading(false);
        return;
      }

      // Fetch weeks with daily plans and tasks for all courses in one query
      const { data: weeks, error: weeksError } = await supabase
        .from('study_weeks')
        .select(`
          id,
          course_id,
          daily_plans (
            id,
            study_hours,
            tasks (
              id,
              completed
            )
          )
        `)
        .eq('user_id', user.id)
        .in('course_id', courses.map((c: Course) => c.id));

      if (weeksError) throw weeksError;

      // Calculate stats for each course
      const courseStatsMap = new Map<string, CourseStats>();

      courses.forEach((course: Course) => {
        const courseWeeks = (weeks as StudyWeek[])?.filter((w: StudyWeek) => w.course_id === course.id) || [];
        
        let totalTasks = 0;
        let completedTasks = 0;
        let totalStudyHours = 0;

        courseWeeks.forEach((week: StudyWeek) => {
          week.daily_plans?.forEach((plan: DailyPlan) => {
            totalStudyHours += plan.study_hours || 0;
            plan.tasks?.forEach((task: Task) => {
              totalTasks++;
              if (task.completed) completedTasks++;
            });
          });
        });

        courseStatsMap.set(course.id, {
          courseId: course.id,
          weekCount: courseWeeks.length,
          totalTasks,
          completedTasks,
          totalStudyHours: Math.round(totalStudyHours * 100) / 100,
        });
      });

      setStats(courseStatsMap);
    } catch (err) {
      console.error('Error fetching course stats:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch course statistics');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchCourseStats();
  }, [fetchCourseStats]);

  const getStatsForCourse = (courseId: string): CourseStats => {
    return stats.get(courseId) || {
      courseId,
      weekCount: 0,
      totalTasks: 0,
      completedTasks: 0,
      totalStudyHours: 0,
    };
  };

  const refreshStats = useCallback(() => {
    fetchCourseStats();
  }, [fetchCourseStats]);

  return {
    stats,
    loading,
    error,
    getStatsForCourse,
    refreshStats,
  };
}