'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';

export type Task = {
  id: string;
  daily_plan_id: string;
  task_title: string;
  completed: boolean;
  order_index: number;
};

export type DailyPlan = {
  id: string;
  week_id: string;
  day_of_week: string;
  study_hours: number;
  tasks: Task[];
};

export type StudyWeek = {
  id: string;
  course_id: string;
  week_number: number;
  week_title: string;
  start_date: string;
  end_date: string;
  daily_plans: DailyPlan[];
};

export function usePlanner(courseId?: string) {
  const [weeks, setWeeks] = useState<StudyWeek[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const fetchWeeks = useCallback(async () => {
    if (!courseId) {
      setWeeks([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) throw new Error('Not authenticated');

      // Fetch weeks for this course
      const { data: weeksData, error: weeksError } = await supabase
        .from('study_weeks')
        .select('*')
        .eq('course_id', courseId)
        .eq('user_id', user.id)
        .order('week_number', { ascending: true });

      if (weeksError) throw weeksError;

      // Fetch all daily plans for these weeks
      const weekIds = weeksData?.map(w => w.id) || [];
      const { data: plansData, error: plansError } = await supabase
        .from('daily_plans')
        .select('*')
        .in('week_id', weekIds);

      if (plansError) throw plansError;

      // Fetch all tasks for these plans
      const planIds = plansData?.map(p => p.id) || [];
      const { data: tasksData, error: tasksError } = await supabase
        .from('tasks')
        .select('*')
        .in('daily_plan_id', planIds)
        .order('order_index', { ascending: true });

      if (tasksError) throw tasksError;

      // Organize data
      const dayOrder = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
      
      const organizedWeeks: StudyWeek[] = (weeksData || []).map(week => ({
        ...week,
        daily_plans: (plansData || [])
          .filter(plan => plan.week_id === week.id)
          .map(plan => ({
            ...plan,
            tasks: (tasksData || []).filter(task => task.daily_plan_id === plan.id),
          }))
          .sort((a, b) => {
            // Sort by day of week (Sunday = 0, Monday = 1, etc.)
            return dayOrder.indexOf(a.day_of_week) - dayOrder.indexOf(b.day_of_week);
          }),
      }));

      setWeeks(organizedWeeks);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [supabase, courseId]);

  const toggleTask = async (taskId: string, completed: boolean) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .update({ completed })
        .eq('id', taskId);

      if (error) throw error;

      // Update local state
      setWeeks(prev => prev.map(week => ({
        ...week,
        daily_plans: week.daily_plans.map(plan => ({
          ...plan,
          tasks: plan.tasks.map(task =>
            task.id === taskId ? { ...task, completed } : task
          ),
        })),
      })));
    } catch (err) {
      console.error('Error toggling task:', err);
    }
  };

  const updateStudyHours = async (dailyPlanId: string, hours: number) => {
    try {
      console.log('Updating study hours:', { dailyPlanId, hours });
      
      const { data, error } = await supabase
        .from('daily_plans')
        .update({ study_hours: hours })
        .eq('id', dailyPlanId)
        .select();

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      console.log('Update successful:', data);

      // Update local state
      setWeeks(prev => prev.map(week => ({
        ...week,
        daily_plans: week.daily_plans.map(plan =>
          plan.id === dailyPlanId ? { ...plan, study_hours: hours } : plan
        ),
      })));
    } catch (err) {
      console.error('Error updating study hours:', err);
    }
  };

  const addTask = async (dailyPlanId: string, taskTitle: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // Get fresh data from state to avoid stale closure
      const currentWeeks = weeks;
      const week = currentWeeks.find(w => 
        w.daily_plans.some(p => p.id === dailyPlanId)
      );
      const plan = week?.daily_plans.find(p => p.id === dailyPlanId);
      const orderIndex = (plan?.tasks.length || 0);

      console.log('Adding task:', { 
        dailyPlanId, 
        taskTitle, 
        orderIndex, 
        currentTaskCount: plan?.tasks.length,
        planDayOfWeek: plan?.day_of_week 
      });

      const { data, error } = await supabase
        .from('tasks')
        .insert({
          daily_plan_id: dailyPlanId,
          user_id: user.id,
          task_title: taskTitle,
          completed: false,
          order_index: orderIndex,
        })
        .select()
        .single();

      if (error) throw error;

      console.log('Task added successfully:', data);

      // Update local state immediately and return the updated state
      setWeeks(prev => {
        const updated = prev.map(week => ({
          ...week,
          daily_plans: week.daily_plans.map(plan =>
            plan.id === dailyPlanId
              ? { ...plan, tasks: [...plan.tasks, data] }
              : plan
          ),
        }));
        console.log('State updated, new task count for plan:', 
          updated.find(w => w.daily_plans.some(p => p.id === dailyPlanId))
            ?.daily_plans.find(p => p.id === dailyPlanId)?.tasks.length
        );
        return updated;
      });
      
      // Wait a bit for state to update before resolving
      await new Promise(resolve => setTimeout(resolve, 50));
      
      return data;
    } catch (err) {
      console.error('Error adding task:', err);
      throw err;
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId);

      if (error) throw error;

      // Update local state
      setWeeks(prev => prev.map(week => ({
        ...week,
        daily_plans: week.daily_plans.map(plan => ({
          ...plan,
          tasks: plan.tasks.filter(task => task.id !== taskId),
        })),
      })));
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  const addWeek = async (weekData: {
    week_number: number;
    week_title: string;
    start_date: string;
    end_date: string;
  }) => {
    if (!courseId) throw new Error('No course selected');

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const { data: newWeek, error: weekError } = await supabase
        .from('study_weeks')
        .insert({
          ...weekData,
          course_id: courseId,
          user_id: user.id,
        })
        .select()
        .single();

      if (weekError) throw weekError;

      // Create daily plans for the new week
      const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
      const { data: plans, error: plansError } = await supabase
        .from('daily_plans')
        .insert(
          days.map(day => ({
            week_id: newWeek.id,
            user_id: user.id,
            day_of_week: day,
            study_hours: 0,
          }))
        )
        .select();

      if (plansError) throw plansError;

      // Update local state
      setWeeks(prev => [...prev, { ...newWeek, daily_plans: plans.map(p => ({ ...p, tasks: [] })) }]);
      
      return newWeek;
    } catch (err) {
      console.error('Error adding week:', err);
      throw err;
    }
  };

  const deleteWeek = async (weekId: string) => {
    try {
      const { error } = await supabase
        .from('study_weeks')
        .delete()
        .eq('id', weekId);

      if (error) throw error;

      // Update local state
      setWeeks(prev => prev.filter(week => week.id !== weekId));
    } catch (err) {
      console.error('Error deleting week:', err);
    }
  };

  const updateWeek = async (
    weekId: string, 
    updates: {
      week_title?: string;
      start_date?: string;
      end_date?: string;
    }
  ) => {
    try {
      const { data, error } = await supabase
        .from('study_weeks')
        .update(updates)
        .eq('id', weekId)
        .select()
        .single();

      if (error) throw error;

      // Update local state
      setWeeks(prev => prev.map(week =>
        week.id === weekId ? { ...week, ...data } : week
      ));
    } catch (err) {
      console.error('Error updating week:', err);
      throw err;
    }
  };

  useEffect(() => {
    fetchWeeks();
  }, [fetchWeeks]);

  return {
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
    refetch: fetchWeeks,
  };
}