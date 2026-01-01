-- Complete Medical Study Plan Template with ALL 59 Days
-- Run this AFTER running the template system migration

DO $$
DECLARE
  template_id uuid;
  week_id uuid;
  day_plan_id uuid;
BEGIN
  -- Create main template
  INSERT INTO public.study_plan_templates (template_name, description, category, duration_days, is_public)
  VALUES (
    'Medical School Study Plan (Jan-Feb 2026)',
    'Complete 59-day study plan covering M1, M2S2, M3, and S3 curricula: Neurology, Cardiology, Nephrology, Pulmonology, Gastroenterology, Endocrinology, Infectious Diseases, and Surgery.',
    'Medical',
    59,
    true
  )
  RETURNING id INTO template_id;

  -- ============================================================
  -- WEEK 1: Neurology Foundation (Days 1-7: Jan 1-7)
  -- ============================================================
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 1, 'Neurology Foundation', 0, 6)
  RETURNING id INTO week_id;

  -- Day 1 - Sunday (Jan 1)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'sunday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Clinical Approach to Neurological Disorders', 0),
    (day_plan_id, 'Clinical Examination of Neurological Patients', 1);

  -- Day 2 - Monday (Jan 2)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'monday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Coma: causes, investigations & treatment', 0),
    (day_plan_id, 'The Unconscious Patient', 1);

  -- Day 3 - Tuesday (Jan 3)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'tuesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Stroke 1: pathophysiology and types', 0),
    (day_plan_id, 'Stroke 2: management and complications', 1);

  -- Day 4 - Wednesday (Jan 4)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'wednesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Headache classification and management', 0),
    (day_plan_id, 'Seizure Disorder', 1);

  -- Day 5 - Thursday (Jan 5)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'thursday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Meningitis: pathogenesis & management', 0),
    (day_plan_id, 'Tetanus', 1),
    (day_plan_id, 'Movement Disorder', 2),
    (day_plan_id, 'Paraplegia', 3);

  -- Day 6 - Friday
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'friday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Review all neurology topics', 0),
    (day_plan_id, 'Practice MCQs and clinical scenarios', 1);

  -- Day 7 - Saturday
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'saturday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Light review of weak areas', 0),
    (day_plan_id, 'Rest and consolidation', 1);

  -- ============================================================
  -- WEEK 2: Cardiology Foundation (Days 8-14: Jan 8-14)
  -- ============================================================
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 2, 'Cardiology Foundation', 7, 13)
  RETURNING id INTO week_id;

  -- Day 8 - Sunday (Jan 6)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'sunday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Clinical Approach to Cardiovascular Disorders', 0),
    (day_plan_id, 'Systemic Hypertension: epidemiology and grading', 1),
    (day_plan_id, 'Systemic Hypertension: treatment', 2),
    (day_plan_id, 'Clinical Features and Management of Hypertension', 3);

  -- Day 9 - Monday (Jan 7)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'monday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Heart Failure 1: pathophysiology', 0),
    (day_plan_id, 'Heart Failure 2: management', 1);

  -- Day 10 - Tuesday (Jan 8)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'tuesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Rheumatic Fever (acute)', 0),
    (day_plan_id, 'Rheumatic Heart Disease (chronic)', 1),
    (day_plan_id, 'Rheumatic Fever and Rheumatic Heart Disease', 2);

  -- Day 11 - Wednesday (Jan 9)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'wednesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Infective Endocarditis', 0),
    (day_plan_id, 'Pericarditis', 1),
    (day_plan_id, 'Pericardial Disease', 2);

  -- Day 12 - Thursday (Jan 10)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'thursday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Ischaemic Heart Disease I', 0),
    (day_plan_id, 'Ischaemic Heart Disease II', 1),
    (day_plan_id, 'Coronary Artery Disease', 2);

  -- Day 13 - Friday (Jan 11)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'friday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Cardiomyopathies I & II', 0),
    (day_plan_id, 'Basic Electrocardiography I & II', 1),
    (day_plan_id, 'Management of Cardiac Arrhythmias', 2);

  -- Day 14 - Saturday (Jan 12)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'saturday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Arrhythmias I & II', 0),
    (day_plan_id, 'Adult Congenital Heart Disease', 1),
    (day_plan_id, 'The Heart in Systemic Illnesses', 2);

  -- ============================================================
  -- WEEK 3: Nephrology Complete (Days 15-21: Jan 13-19)
  -- ============================================================
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 3, 'Nephrology Complete', 14, 20)
  RETURNING id INTO week_id;

  -- Day 15 - Sunday (Jan 13)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'sunday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Clinical Approach to Kidney and UT Disorders', 0),
    (day_plan_id, 'Urinary Tract Infection', 1);

  -- Day 16 - Monday (Jan 14)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'monday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Glomerulonephritis 1 & 2', 0),
    (day_plan_id, 'Nephrotic Syndrome', 1),
    (day_plan_id, 'Management of Nephrotic Syndrome', 2),
    (day_plan_id, 'Management of Glomerulonephritis', 3);

  -- Day 17 - Tuesday (Jan 15)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'tuesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Acute Renal Failure 1 & 2', 0),
    (day_plan_id, 'Management of AKI', 1),
    (day_plan_id, 'Evaluation of Kidney Function', 2);

  -- Day 18 - Wednesday (Jan 16)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'wednesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Chronic Kidney Disease 1 & 2', 0),
    (day_plan_id, 'Management of CKD', 1),
    (day_plan_id, 'Approach to Patient with CKD', 2);

  -- Day 19 - Thursday (Jan 17)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'thursday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Cystic Disease of the Kidney', 0),
    (day_plan_id, 'Adult Polycystic Disease', 1),
    (day_plan_id, 'Obstructive Nephropathy', 2);

  -- Day 20 - Friday (Jan 18)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'friday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Fluid & Electrolyte Balance', 0),
    (day_plan_id, 'Renal Replacement Therapy 1: Dialysis', 1);

  -- Day 21 - Saturday (Jan 19)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'saturday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Revision: Neurology & Cardiology Review', 0);

  -- ============================================================
  -- WEEK 4: Pulmonology Complete (Days 22-28: Jan 20-26)
  -- ============================================================
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 4, 'Pulmonology Complete', 21, 27)
  RETURNING id INTO week_id;

  -- Day 22 - Sunday (Jan 20)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'sunday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Clinical Approach to Respiratory Disorders', 0),
    (day_plan_id, 'Bronchial Asthma', 1),
    (day_plan_id, 'Acute Severe Asthma', 2);

  -- Day 23 - Monday (Jan 21)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'monday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Chronic Obstructive Airway Disease', 0),
    (day_plan_id, 'Respiratory Failure', 1);

  -- Day 24 - Tuesday (Jan 22)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'tuesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Pneumonias', 0),
    (day_plan_id, 'Tuberculosis 1 & 2', 1);

  -- Day 25 - Wednesday (Jan 23)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'wednesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Suppurative Lung Diseases', 0),
    (day_plan_id, 'Pneumoconiosis', 1),
    (day_plan_id, 'Occupational Lung Diseases', 2),
    (day_plan_id, 'Extrinsic Allergic Alveolitis', 3);

  -- Day 26 - Thursday (Jan 24)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'thursday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Lung Cancers', 0),
    (day_plan_id, 'Pulmonary Embolism', 1),
    (day_plan_id, 'Acute Respiratory Distress Syndrome', 2);

  -- Day 27 - Friday (Jan 25)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'friday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Interstitial & Infiltrative Lung Diseases', 0),
    (day_plan_id, 'Empyema Thoracis and Lung Abscess', 1);

  -- Day 28 - Saturday (Jan 26)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'saturday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Revision: Nephrology & Pulmonology Review', 0);

  -- ============================================================
  -- WEEK 5: Gastroenterology & Hepatology (Days 29-35: Jan 27 - Feb 2)
  -- ============================================================
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 5, 'Gastroenterology & Hepatology', 28, 34)
  RETURNING id INTO week_id;

  -- Day 29 - Sunday (Jan 27)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'sunday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Clinical Approach to GI Disorders', 0),
    (day_plan_id, 'Peptic Ulcer Disease', 1),
    (day_plan_id, 'Upper GI Bleeding', 2);

  -- Day 30 - Monday (Jan 28)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'monday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Gastroesophageal Reflux Disease', 0),
    (day_plan_id, 'Oesophageal Diseases', 1);

  -- Day 31 - Tuesday (Jan 29)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'tuesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Diarrhoeal Diseases I (Acute)', 0),
    (day_plan_id, 'Diarrhoeal Diseases II (Chronic)', 1),
    (day_plan_id, 'Irritable Bowel Syndrome', 2);

  -- Day 32 - Wednesday (Jan 30)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'wednesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Acute Hepatitis', 0),
    (day_plan_id, 'Acute Viral Hepatitis', 1);

  -- Day 33 - Thursday (Jan 31)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'thursday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Chronic Hepatitis', 0),
    (day_plan_id, 'Chronic Viral Hepatitis (B & C)', 1),
    (day_plan_id, 'Chronic Viral Hepatitis 1 (HBV & HCV)', 2);

  -- Day 34 - Friday (Feb 1)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'friday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Liver Cirrhosis', 0),
    (day_plan_id, 'Primary Liver Cell Carcinoma', 1);

  -- Day 35 - Saturday (Feb 2)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'saturday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Revision: Complete GI/Hepatology Review', 0);

  -- ============================================================
  -- WEEK 6: Endocrinology Complete (Days 36-42: Feb 3-9)
  -- ============================================================
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 6, 'Endocrinology Complete', 35, 41)
  RETURNING id INTO week_id;

  -- Day 36 - Sunday (Feb 3)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'sunday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Clinical Approach to Endocrine Disorders', 0),
    (day_plan_id, 'Diabetes Mellitus 1: definition & classification', 1),
    (day_plan_id, 'Diabetes Mellitus 2: treatment', 2);

  -- Day 37 - Monday (Feb 4)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'monday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Diabetes Mellitus 3: acute complications', 0),
    (day_plan_id, 'Diabetes Mellitus 4: chronic complications', 1),
    (day_plan_id, 'Prevention & Management of Diabetes Foot Disease', 2);

  -- Day 38 - Tuesday (Feb 5)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'tuesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Thyroid Diseases 1: anatomy & physiology', 0),
    (day_plan_id, 'Thyroid Diseases 2: thyrotoxicosis', 1),
    (day_plan_id, 'Thyroid Diseases 3: hypothyroidism', 2);

  -- Day 39 - Wednesday (Feb 6)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'wednesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Short Stature', 0),
    (day_plan_id, 'Acromegaly', 1),
    (day_plan_id, 'Diabetes Insipidus', 2);

  -- Day 40 - Thursday (Feb 7)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'thursday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Addison''s Disease', 0),
    (day_plan_id, 'Cushing''s Syndrome', 1),
    (day_plan_id, 'Congenital Adrenal Hyperplasia', 2),
    (day_plan_id, 'Endocrine Hypertension', 3);

  -- Day 41 - Friday (Feb 8)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'friday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Disorder of Calcium Metabolism', 0),
    (day_plan_id, 'Gout', 1),
    (day_plan_id, 'Hypoglycaemia', 2),
    (day_plan_id, 'Pheochromocytoma', 3),
    (day_plan_id, 'Neuroendocrine Tumors', 4),
    (day_plan_id, 'Obesity & Lipid Metabolism', 5);

  -- Day 42 - Saturday (Feb 9)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'saturday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Revision: Endocrinology Complete Review', 0);

  -- ============================================================
  -- WEEK 7: Infectious Diseases (Days 43-49: Feb 10-16)
  -- ============================================================
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 7, 'Infectious Diseases & Tropical Medicine', 42, 48)
  RETURNING id INTO week_id;

  -- Day 43 - Sunday (Feb 10)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'sunday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Clinical Approach to Infectious Disease', 0),
    (day_plan_id, 'Concept and Classification of Infectious Diseases', 1),
    (day_plan_id, 'Immunological Bases of Infectious Diseases', 2);

  -- Day 44 - Monday (Feb 11)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'monday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Pyrexia of Unknown Origin', 0),
    (day_plan_id, 'Overview of Bacterial Infections', 1),
    (day_plan_id, 'Salmonelosis', 2),
    (day_plan_id, 'Cholera', 3);

  -- Day 45 - Tuesday (Feb 12)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'tuesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Overview of Viral Infections', 0),
    (day_plan_id, 'Overview of Parasitic Infections', 1),
    (day_plan_id, 'Viral Haemorrhagic Fevers', 2);

  -- Day 46 - Wednesday (Feb 13)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'wednesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Malaria 1 & 2', 0),
    (day_plan_id, 'Schistosomiasis', 1);

  -- Day 47 - Thursday (Feb 14)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'thursday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'HIV 1 & 2', 0),
    (day_plan_id, 'Opportunistic Infections in HIV', 1),
    (day_plan_id, 'CNS Opportunistic Infections & HIV/TB Co-Infection', 2);

  -- Day 48 - Friday (Feb 15)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'friday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Sepsis and Sepsis Syndromes', 0),
    (day_plan_id, 'Hospital Acquired Infections', 1),
    (day_plan_id, 'Universal Standard Precautions', 2);

  -- Day 49 - Saturday (Feb 16)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'saturday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Classes of Antibiotics', 0),
    (day_plan_id, 'Antibiotic Stewardship', 1),
    (day_plan_id, 'Mechanisms of Antibiotic Resistance', 2);

  -- ============================================================
  -- WEEK 8: Dermatology, Rheumatology & Surgery (Days 50-56: Feb 17-23)
  -- ============================================================
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 8, 'Dermatology, Rheumatology & Surgery', 49, 55)
  RETURNING id INTO week_id;

  -- Day 50 - Sunday (Feb 17)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'sunday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Blistering Disorders', 0),
    (day_plan_id, 'Leprosy', 1),
    (day_plan_id, 'Allergic Skin Disease', 2),
    (day_plan_id, 'Sexually Transmitted Disease', 3);

  -- Day 51 - Monday (Feb 18)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'monday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Rheumatoid Arthritis', 0),
    (day_plan_id, 'Seronegative Arthritis', 1),
    (day_plan_id, 'Polymyositis/Dermatomyositis', 2);

  -- Day 52 - Tuesday (Feb 19)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'tuesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Principles of Cancer Treatment', 0),
    (day_plan_id, 'Fluids and Electrolytes in Surgical Practice', 1);

  -- Day 53 - Wednesday (Feb 20)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'wednesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Principles of Wound Healing', 0),
    (day_plan_id, 'Surgical Wounds: Classification & Complications', 1);

  -- Day 54 - Thursday (Feb 21)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'thursday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Head Injury', 0),
    (day_plan_id, 'Burns: causes, treatment, and complications', 1),
    (day_plan_id, 'Trauma I & II', 2),
    (day_plan_id, 'Spinal Cord Injury', 3);

  -- Day 55 - Friday (Feb 22)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'friday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Blood Transfusion and Complications', 0),
    (day_plan_id, 'Haemorrhage and Shock', 1);

  -- Day 56 - Saturday (Feb 23)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'saturday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Revision: ID, Derm, Rheum, Surgery Basics', 0);

  -- ============================================================
  -- WEEK 9: Surgery Systems & Final Review (Days 57-59: Feb 24-26)
  -- ============================================================
  INSERT INTO public.template_weeks (template_id, week_number, week_title, start_day, end_day)
  VALUES (template_id, 9, 'Surgery Systems & Final Review', 56, 58)
  RETURNING id INTO week_id;

  -- Day 57 - Sunday (Feb 24)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'sunday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Surgery for Peptic Ulcer Disease', 0),
    (day_plan_id, 'Gastric Outlet Obstruction', 1),
    (day_plan_id, 'Gastric Ulcer and Cancer', 2),
    (day_plan_id, 'Gastrointestinal Fistulae', 3),
    (day_plan_id, 'Intestinal Obstruction', 4),
    (day_plan_id, 'Typhoid Perforation', 5),
    (day_plan_id, 'Acute Abdomen', 6);

  -- Day 58 - Monday (Feb 25)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'monday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Liver Abscess, Cyst and Tumours', 0),
    (day_plan_id, 'Gallbladder Stones & Obstructive Jaundice', 1),
    (day_plan_id, 'Biliary Atresia', 2),
    (day_plan_id, 'Pancreatitis and Complications', 3),
    (day_plan_id, 'Pancreatic Pseudocyst', 4),
    (day_plan_id, 'Portal Hypertension & Oesophageal Varices', 5),
    (day_plan_id, 'Intra-Abdominal Abscesses', 6);

  -- Day 59 - Tuesday (Feb 26)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'tuesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Benign Prostatic Hyperplasia', 0),
    (day_plan_id, 'Prostate Cancer & Bladder Cancers', 1),
    (day_plan_id, 'Renal Adenocarcinoma', 2),
    (day_plan_id, 'Urinary Stones & Urethral Strictures', 3),
    (day_plan_id, 'Hydronephrosis & Obstructive Uropathy', 4);

  -- Day 60 - Wednesday (Feb 27)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'wednesday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Abdominal Masses in Children', 0),
    (day_plan_id, 'Spinal Dysraphism and Hydrocephalus', 1),
    (day_plan_id, 'Cleft Lip and Palate', 2),
    (day_plan_id, 'Anorectal Malformations', 3),
    (day_plan_id, 'Ambiguous Genitalia/Intersex', 4),
    (day_plan_id, 'Colostomy', 5);

  -- Day 61 - Thursday (Feb 28)
  INSERT INTO public.template_daily_plans (template_week_id, day_of_week)
  VALUES (week_id, 'thursday') RETURNING id INTO day_plan_id;
  INSERT INTO public.template_tasks (template_daily_plan_id, task_title, order_index) VALUES
    (day_plan_id, 'Breast Cancer', 0),
    (day_plan_id, 'Haemorrhoids', 1),
    (day_plan_id, 'Superficial Skin Cancer', 2),
    (day_plan_id, 'Colorectal Cancers', 3),
    (day_plan_id, 'Chronic Leg Ulcer', 4),
    (day_plan_id, 'CNS Infections & Brain Tumours', 5),
    (day_plan_id, 'Basic Surgical Skills', 6),
    (day_plan_id, 'Case Presentations Review', 7);

  RAISE NOTICE 'Complete Medical Study Plan Template created with ID: %', template_id;
END $$;