'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';

export type TemplateTask = {
  id: string;
  template_daily_plan_id: string;
  task_title: string;
  order_index: number;
};

export type TemplateDailyPlan = {
  id: string;
  template_week_id: string;
  day_of_week: string;
  tasks: TemplateTask[];
};

export type TemplateWeek = {
  id: string;
  template_id: string;
  week_number: number;
  week_title: string;
  start_day: number;
  end_day: number;
  daily_plans: TemplateDailyPlan[];
};

export type StudyPlanTemplate = {
  id: string;
  template_name: string;
  description: string | null;
  category: string | null;
  duration_days: number;
  is_public: boolean;
  created_by: string | null;
  created_at: string;
  weeks: TemplateWeek[];
};

export function useTemplates() {
  const [templates, setTemplates] = useState<StudyPlanTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const fetchTemplates = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all public templates
      const { data: templatesData, error: templatesError } = await supabase
        .from('study_plan_templates')
        .select('*')
        .eq('is_public', true)
        .order('created_at', { ascending: false });

      if (templatesError) throw templatesError;

      if (!templatesData || templatesData.length === 0) {
        setTemplates([]);
        setLoading(false);
        return;
      }

      // Fetch all weeks for these templates
      const templateIds = templatesData.map(t => t.id);
      const { data: weeksData, error: weeksError } = await supabase
        .from('template_weeks')
        .select('*')
        .in('template_id', templateIds)
        .order('week_number', { ascending: true });

      if (weeksError) throw weeksError;

      // Fetch all daily plans for these weeks
      const weekIds = weeksData?.map(w => w.id) || [];
      const { data: plansData, error: plansError } = await supabase
        .from('template_daily_plans')
        .select('*')
        .in('template_week_id', weekIds);

      if (plansError) throw plansError;

      // Fetch all tasks for these plans
      const planIds = plansData?.map(p => p.id) || [];
      const { data: tasksData, error: tasksError } = await supabase
        .from('template_tasks')
        .select('*')
        .in('template_daily_plan_id', planIds)
        .order('order_index', { ascending: true });

      if (tasksError) throw tasksError;

      // Organize data hierarchically
      const organizedTemplates: StudyPlanTemplate[] = templatesData.map(template => ({
        ...template,
        weeks: (weeksData || [])
          .filter(week => week.template_id === template.id)
          .map(week => ({
            ...week,
            daily_plans: (plansData || [])
              .filter(plan => plan.template_week_id === week.id)
              .map(plan => ({
                ...plan,
                tasks: (tasksData || [])
                  .filter(task => task.template_daily_plan_id === plan.id),
              })),
          })),
      }));

      setTemplates(organizedTemplates);
    } catch (err) {
      console.error('Error fetching templates:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch templates');
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  const importTemplate = async (templateId: string, courseId: string, startDate: Date) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // Call the database function to import the template
      const { data, error } = await supabase.rpc('import_template_to_course', {
        p_template_id: templateId,
        p_course_id: courseId,
        p_start_date: startDate.toISOString().split('T')[0],
      });

      if (error) throw error;

      return data;
    } catch (err) {
      console.error('Error importing template:', err);
      throw err;
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, [fetchTemplates]);

  return {
    templates,
    loading,
    error,
    importTemplate,
    refetch: fetchTemplates,
  };
}