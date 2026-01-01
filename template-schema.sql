-- Migration: Add Study Plan Templates System
-- Run this in your Supabase SQL Editor

-- Step 1: Create Study Plan Templates Table
CREATE TABLE IF NOT EXISTS public.study_plan_templates (
  id uuid primary key default uuid_generate_v4(),
  template_name text not null,
  description text,
  category text, -- e.g., 'Medical', 'Engineering', 'General'
  duration_days integer not null,
  is_public boolean default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Step 2: Create Template Weeks Table
CREATE TABLE IF NOT EXISTS public.template_weeks (
  id uuid primary key default uuid_generate_v4(),
  template_id uuid references public.study_plan_templates(id) on delete cascade not null,
  week_number integer not null,
  week_title text not null,
  start_day integer not null, -- Day offset from start (0 = day 1)
  end_day integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Step 3: Create Template Daily Plans Table
CREATE TABLE IF NOT EXISTS public.template_daily_plans (
  id uuid primary key default uuid_generate_v4(),
  template_week_id uuid references public.template_weeks(id) on delete cascade not null,
  day_of_week text not null check (day_of_week in ('sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday')),
  suggested_hours numeric(4,1) default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Step 4: Create Template Tasks Table
CREATE TABLE IF NOT EXISTS public.template_tasks (
  id uuid primary key default uuid_generate_v4(),
  template_daily_plan_id uuid references public.template_daily_plans(id) on delete cascade not null,
  task_title text not null,
  order_index integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Step 5: Enable RLS
ALTER TABLE public.study_plan_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.template_weeks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.template_daily_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.template_tasks ENABLE ROW LEVEL SECURITY;

-- Step 6: Create RLS Policies (allow everyone to read public templates)
CREATE POLICY "Anyone can view public templates"
  ON public.study_plan_templates FOR SELECT
  USING (is_public = true OR created_by = auth.uid());

CREATE POLICY "Users can create templates"
  ON public.study_plan_templates FOR INSERT
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update own templates"
  ON public.study_plan_templates FOR UPDATE
  USING (auth.uid() = created_by);

CREATE POLICY "Users can delete own templates"
  ON public.study_plan_templates FOR DELETE
  USING (auth.uid() = created_by);

-- Template weeks, daily plans, and tasks are readable if parent template is public
CREATE POLICY "Anyone can view public template weeks"
  ON public.template_weeks FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.study_plan_templates 
      WHERE id = template_id AND (is_public = true OR created_by = auth.uid())
    )
  );

CREATE POLICY "Anyone can view public template daily plans"
  ON public.template_daily_plans FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.template_weeks tw
      JOIN public.study_plan_templates t ON t.id = tw.template_id
      WHERE tw.id = template_week_id AND (t.is_public = true OR t.created_by = auth.uid())
    )
  );

CREATE POLICY "Anyone can view public template tasks"
  ON public.template_tasks FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.template_daily_plans tdp
      JOIN public.template_weeks tw ON tw.id = tdp.template_week_id
      JOIN public.study_plan_templates t ON t.id = tw.template_id
      WHERE tdp.id = template_daily_plan_id AND (t.is_public = true OR t.created_by = auth.uid())
    )
  );

-- Step 7: Create indexes
CREATE INDEX IF NOT EXISTS study_plan_templates_category_idx ON public.study_plan_templates(category);
CREATE INDEX IF NOT EXISTS study_plan_templates_is_public_idx ON public.study_plan_templates(is_public);
CREATE INDEX IF NOT EXISTS template_weeks_template_id_idx ON public.template_weeks(template_id);
CREATE INDEX IF NOT EXISTS template_daily_plans_template_week_id_idx ON public.template_daily_plans(template_week_id);
CREATE INDEX IF NOT EXISTS template_tasks_template_daily_plan_id_idx ON public.template_tasks(template_daily_plan_id);

-- Step 8: Add updated_at trigger
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.study_plan_templates
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

-- Step 9: Insert the Medical Study Plan Template
DO $$
DECLARE
  template_id uuid;
  week1_id uuid;
  week2_id uuid;
  week3_id uuid;
  week4_id uuid;
  week5_id uuid;
  week6_id uuid;
  week7_id uuid;
  week8_id uuid;
  week9_id uuid;
BEGIN
  -- Create main template
  INSERT INTO public.study_plan_templates (template_name, description, category, duration_days, is_public)
  VALUES (
    'Medical School Study Plan (Jan-Feb 2026)',
    'Comprehensive 59-day study plan covering Neurology, Cardiology, Nephrology, Pulmonology, Gastroenterology, Endocrinology, Infectious Diseases, and Surgery for medical students preparing for M1, M2S2, M3, and S3 examinations.',
    'Medical',
    59,
    true
  )
  RETURNING id INTO template_id;

  -- Week 1: Neurology Foundation (Days 1-7)
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 1, 'Neurology Foundation', 0, 6)
  RETURNING id INTO week1_id;

  -- Week 2: Cardiology Foundation (Days 8-14)
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 2, 'Cardiology Foundation', 7, 13)
  RETURNING id INTO week2_id;

  -- Week 3: Nephrology Complete (Days 15-21)
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 3, 'Nephrology Complete', 14, 20)
  RETURNING id INTO week3_id;

  -- Week 4: Pulmonology Complete (Days 22-28)
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 4, 'Pulmonology Complete', 21, 27)
  RETURNING id INTO week4_id;

  -- Week 5: Gastroenterology & Hepatology (Days 29-35)
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 5, 'Gastroenterology & Hepatology', 28, 34)
  RETURNING id INTO week5_id;

  -- Week 6: Endocrinology Complete (Days 36-42)
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 6, 'Endocrinology Complete', 35, 41)
  RETURNING id INTO week6_id;

  -- Week 7: Infectious Diseases (Days 43-49)
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 7, 'Infectious Diseases & Tropical Medicine', 42, 48)
  RETURNING id INTO week7_id;

  -- Week 8: Dermatology, Rheumatology & Surgery Basics (Days 50-56)
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 8, 'Dermatology, Rheumatology & Surgery', 49, 55)
  RETURNING id INTO week8_id;

  -- Week 9: Surgery Systems & Final Review (Days 57-59)
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 9, 'Surgery Systems & Final Review', 56, 58)
  RETURNING id INTO week9_id;

  -- Now insert daily plans and tasks for each week
  -- This is a sample structure - you'll want to populate with actual tasks
  
  -- Example for Week 1, Day 1 (Sunday)
  DECLARE
    sunday_plan_id uuid;
  BEGIN
    INSERT INTO public.template_daily_plans (template_week_id, day_of_week, suggested_hours)
    VALUES (week1_id, 'sunday', 8)
    RETURNING id INTO sunday_plan_id;
    
    INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index)
    VALUES 
      (sunday_plan_id, 'Clinical Approach to Neurological Disorders', 0),
      (sunday_plan_id, 'Clinical Examination of Neurological Patients', 1),
      (sunday_plan_id, 'Practice neurological examination techniques', 2),
      (sunday_plan_id, 'Review lecture notes and create summary', 3);
  END;
  
  -- You would continue this pattern for all days and weeks
  -- For brevity, I'm showing the structure with one example
  
END $$;

-- Step 10: Create function to import template to user's course
CREATE OR REPLACE FUNCTION public.import_template_to_course(
  p_template_id uuid,
  p_course_id uuid,
  p_start_date date
)
RETURNS TABLE (week_id uuid, week_number integer) AS $$
DECLARE
  v_user_id uuid;
  v_template_week record;
  v_template_daily_plan record;
  v_template_task record;
  v_new_week_id uuid;
  v_new_daily_plan_id uuid;
  v_calculated_start_date date;
  v_calculated_end_date date;
BEGIN
  -- Get current user
  v_user_id := auth.uid();
  
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'User not authenticated';
  END IF;
  
  -- Loop through template weeks
  FOR v_template_week IN 
    SELECT * FROM public.template_weeks 
    WHERE template_id = p_template_id 
    ORDER BY week_number
  LOOP
    -- Calculate actual dates based on start_date and day offsets
    v_calculated_start_date := p_start_date + v_template_week.start_day;
    v_calculated_end_date := p_start_date + v_template_week.end_day;
    
    -- Insert new week
    INSERT INTO public.study_weeks (
      user_id, 
      course_id, 
      week_number, 
      week_title, 
      start_date, 
      end_date
    )
    VALUES (
      v_user_id,
      p_course_id,
      v_template_week.week_number,
      v_template_week.week_title,
      v_calculated_start_date,
      v_calculated_end_date
    )
    RETURNING id INTO v_new_week_id;
    
    -- Loop through daily plans for this week
    FOR v_template_daily_plan IN
      SELECT * FROM public.template_daily_plans
      WHERE template_week_id = v_template_week.id
      ORDER BY CASE day_of_week
        WHEN 'sunday' THEN 0
        WHEN 'monday' THEN 1
        WHEN 'tuesday' THEN 2
        WHEN 'wednesday' THEN 3
        WHEN 'thursday' THEN 4
        WHEN 'friday' THEN 5
        WHEN 'saturday' THEN 6
      END
    LOOP
      -- Insert daily plan
      INSERT INTO public.daily_plans (
        week_id,
        user_id,
        day_of_week,
        study_hours
      )
      VALUES (
        v_new_week_id,
        v_user_id,
        v_template_daily_plan.day_of_week,
        v_template_daily_plan.suggested_hours
      )
      RETURNING id INTO v_new_daily_plan_id;
      
      -- Loop through tasks for this daily plan
      FOR v_template_task IN
        SELECT * FROM public.template_tasks
        WHERE template_daily_plan_id = v_template_daily_plan.id
        ORDER BY order_index
      LOOP
        -- Insert task
        INSERT INTO public.tasks (
          daily_plan_id,
          user_id,
          task_title,
          completed,
          order_index
        )
        VALUES (
          v_new_daily_plan_id,
          v_user_id,
          v_template_task.task_title,
          false,
          v_template_task.order_index
        );
      END LOOP;
    END LOOP;
    
    -- Return week info
    week_id := v_new_week_id;
    week_number := v_template_week.week_number;
    RETURN NEXT;
  END LOOP;
  
  RETURN;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Migration complete!
-- Users can now browse templates and import them to their courses