'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';

export type Course = {
  id: string;
  user_id: string;
  course_name: string;
  color: string;
  description: string | null;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
};

export type CourseWithWeeks = Course & {
  week_count: number;
  total_tasks: number;
  completed_tasks: number;
};

export function useCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const fetchCourses = useCallback(async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) throw new Error('Not authenticated');

      const { data, error: fetchError } = await supabase
        .from('courses')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      setCourses(data || []);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  const addCourse = async (courseData: {
    course_name: string;
    color?: string;
    description?: string;
  }) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const { data, error: insertError } = await supabase
        .from('courses')
        .insert({
          ...courseData,
          user_id: user.id,
          color: courseData.color || '#3B82F6',
        })
        .select()
        .single();

      if (insertError) throw insertError;

      setCourses(prev => [data, ...prev]);
      return data;
    } catch (err) {
      console.error('Error adding course:', err);
      throw err;
    }
  };

  const updateCourse = async (
    courseId: string,
    updates: {
      course_name?: string;
      color?: string;
      description?: string;
      is_archived?: boolean;
    }
  ) => {
    try {
      const { data, error: updateError } = await supabase
        .from('courses')
        .update(updates)
        .eq('id', courseId)
        .select()
        .single();

      if (updateError) throw updateError;

      setCourses(prev => prev.map(course =>
        course.id === courseId ? data : course
      ));
    } catch (err) {
      console.error('Error updating course:', err);
      throw err;
    }
  };

  const deleteCourse = async (courseId: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('courses')
        .delete()
        .eq('id', courseId);

      if (deleteError) throw deleteError;

      setCourses(prev => prev.filter(course => course.id !== courseId));
    } catch (err) {
      console.error('Error deleting course:', err);
      throw err;
    }
  };

  const archiveCourse = async (courseId: string) => {
    await updateCourse(courseId, { is_archived: true });
  };

  const unarchiveCourse = async (courseId: string) => {
    await updateCourse(courseId, { is_archived: false });
  };

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  return {
    courses,
    loading,
    error,
    addCourse,
    updateCourse,
    deleteCourse,
    archiveCourse,
    unarchiveCourse,
    refetch: fetchCourses,
  };
}
