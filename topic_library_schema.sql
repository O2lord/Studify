-- Migration: Add Topic Library System
-- Run this in your Supabase SQL Editor

-- Step 1: Create Topic Categories Table
CREATE TABLE IF NOT EXISTS public.topic_categories (
  id uuid primary key default uuid_generate_v4(),
  category_name text not null unique,
  description text,
  color text default '#3B82F6',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Step 2: Create Topics Table
CREATE TABLE IF NOT EXISTS public.topics (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references public.topic_categories(id) on delete cascade not null,
  topic_title text not null,
  specialty text not null check (specialty in ('Medicine', 'Surgery', 'Both')),
  level text check (level in ('M1', 'M2S2', 'M3', 'S3', 'All')),
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Step 3: Enable RLS
ALTER TABLE public.topic_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.topics ENABLE ROW LEVEL SECURITY;

-- Step 4: Create RLS Policies (allow everyone to read)
CREATE POLICY "Anyone can view topic categories"
  ON public.topic_categories FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view topics"
  ON public.topics FOR SELECT
  USING (true);

-- Step 5: Create indexes
CREATE INDEX IF NOT EXISTS topics_category_id_idx ON public.topics(category_id);
CREATE INDEX IF NOT EXISTS topics_specialty_idx ON public.topics(specialty);
CREATE INDEX IF NOT EXISTS topics_level_idx ON public.topics(level);

-- Step 6: Insert Topic Categories
INSERT INTO public.topic_categories (category_name, description, color) VALUES
  ('Neurology', 'Neurological disorders and conditions', '#8B5CF6'),
  ('Cardiology', 'Cardiovascular diseases and conditions', '#EF4444'),
  ('Nephrology', 'Kidney and urinary tract disorders', '#3B82F6'),
  ('Pulmonology', 'Respiratory system diseases', '#06B6D4'),
  ('Gastroenterology', 'Digestive system disorders', '#F59E0B'),
  ('Endocrinology', 'Hormonal and metabolic disorders', '#10B981'),
  ('Infectious Diseases', 'Bacterial, viral, and parasitic infections', '#EC4899'),
  ('Rheumatology', 'Joint and autoimmune disorders', '#F97316'),
  ('Dermatology', 'Skin conditions and diseases', '#14B8A6'),
  ('Surgery General', 'General surgical procedures', '#6366F1'),
  ('Urology', 'Urinary system surgery', '#8B5CF6'),
  ('Pediatric Surgery', 'Surgical conditions in children', '#F472B6'),
  ('Trauma & Emergency', 'Trauma management and emergency care', '#DC2626'),
  ('Hepatobiliary', 'Liver, gallbladder, and pancreatic surgery', '#D97706'),
  ('Other', 'Miscellaneous medical topics', '#6B7280')
ON CONFLICT (category_name) DO NOTHING;

-- Step 7: Insert Medicine Topics from M1 Schedule
DO $$
DECLARE
  neuro_cat_id uuid;
  cardio_cat_id uuid;
  nephro_cat_id uuid;
  endo_cat_id uuid;
  pulmo_cat_id uuid;
  gastro_cat_id uuid;
  infect_cat_id uuid;
BEGIN
  -- Get category IDs
  SELECT id INTO neuro_cat_id FROM public.topic_categories WHERE category_name = 'Neurology';
  SELECT id INTO cardio_cat_id FROM public.topic_categories WHERE category_name = 'Cardiology';
  SELECT id INTO nephro_cat_id FROM public.topic_categories WHERE category_name = 'Nephrology';
  SELECT id INTO endo_cat_id FROM public.topic_categories WHERE category_name = 'Endocrinology';
  SELECT id INTO pulmo_cat_id FROM public.topic_categories WHERE category_name = 'Pulmonology';
  SELECT id INTO gastro_cat_id FROM public.topic_categories WHERE category_name = 'Gastroenterology';
  SELECT id INTO infect_cat_id FROM public.topic_categories WHERE category_name = 'Infectious Diseases';

  -- Neurology Topics (M1)
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (neuro_cat_id, 'Clinical Approach to Neurological Disorders', 'Medicine', 'M1'),
    (neuro_cat_id, 'Tetanus', 'Medicine', 'M1'),
    (neuro_cat_id, 'Meningitis: Pathogenesis & Management', 'Medicine', 'M1'),
    (neuro_cat_id, 'Coma: Causes, Investigations & Treatment', 'Medicine', 'M1'),
    (neuro_cat_id, 'Stroke 1', 'Medicine', 'M1'),
    (neuro_cat_id, 'Stroke 2', 'Medicine', 'M1'),
    (neuro_cat_id, 'Headache', 'Medicine', 'M1'),
    (neuro_cat_id, 'Seizure Disorder', 'Medicine', 'M1'),
    (neuro_cat_id, 'Paraplegia', 'Medicine', 'M1'),
    (neuro_cat_id, 'Movement Disorder', 'Medicine', 'M3'),
    (neuro_cat_id, 'Clinical Examination of Neurological Patients', 'Medicine', 'M3');

  -- Cardiology Topics (M1 & M3)
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (cardio_cat_id, 'Clinical Approach to Cardiovascular Disorders', 'Medicine', 'M1'),
    (cardio_cat_id, 'Systemic Hypertension 1: Epidemiology & Grading', 'Medicine', 'M1'),
    (cardio_cat_id, 'Systemic Hypertension 2: Treatment & Complications', 'Medicine', 'M1'),
    (cardio_cat_id, 'Systemic Hypertension 3: Special Populations', 'Medicine', 'M1'),
    (cardio_cat_id, 'Heart Failure 1: Pathophysiology', 'Medicine', 'M1'),
    (cardio_cat_id, 'Heart Failure 2: Management', 'Medicine', 'M1'),
    (cardio_cat_id, 'Rheumatic Fever (Acute)', 'Medicine', 'M1'),
    (cardio_cat_id, 'Rheumatic Heart Disease (Chronic)', 'Medicine', 'M1'),
    (cardio_cat_id, 'Infective Endocarditis', 'Medicine', 'M1'),
    (cardio_cat_id, 'Pericarditis', 'Medicine', 'M1'),
    (cardio_cat_id, 'Clinical Features and Management of Hypertension', 'Medicine', 'M3'),
    (cardio_cat_id, 'Heart Failure', 'Medicine', 'M3'),
    (cardio_cat_id, 'Rheumatic Fever and Rheumatic Heart Disease', 'Medicine', 'M3'),
    (cardio_cat_id, 'Pericardial Disease', 'Medicine', 'M3'),
    (cardio_cat_id, 'Coronary Artery Disease', 'Medicine', 'M3'),
    (cardio_cat_id, 'Cardiomyopathies', 'Medicine', 'M3'),
    (cardio_cat_id, 'Adult Congenital Heart Disease', 'Medicine', 'M3'),
    (cardio_cat_id, 'Basic Electrocardiography and Cardiac Arrhythmias', 'Medicine', 'M3');

  -- Nephrology Topics (M1 & M3)
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (nephro_cat_id, 'Clinical Approach to Kidney and UT Disorders', 'Medicine', 'M1'),
    (nephro_cat_id, 'Urinary Tract Infection', 'Medicine', 'M1'),
    (nephro_cat_id, 'Glomerulonephritis 1', 'Medicine', 'M1'),
    (nephro_cat_id, 'Glomerulonephritis 2', 'Medicine', 'M1'),
    (nephro_cat_id, 'Nephrotic Syndrome', 'Medicine', 'M1'),
    (nephro_cat_id, 'Acute Renal Failure 1', 'Medicine', 'M1'),
    (nephro_cat_id, 'Acute Renal Failure 2', 'Medicine', 'M1'),
    (nephro_cat_id, 'Chronic Kidney Disease 1', 'Medicine', 'M1'),
    (nephro_cat_id, 'Chronic Kidney Disease 2', 'Medicine', 'M1'),
    (nephro_cat_id, 'Fluid & Electrolyte Balance', 'Medicine', 'M1'),
    (nephro_cat_id, 'Approach to Patient with CKD', 'Medicine', 'M3'),
    (nephro_cat_id, 'Adult Polycystic Disease', 'Medicine', 'M3'),
    (nephro_cat_id, 'Cystic Disease of the Kidney', 'Medicine', 'M3'),
    (nephro_cat_id, 'Renal Replacement Therapy 1: Dialysis', 'Medicine', 'M3'),
    (nephro_cat_id, 'Renal Replacement Therapy 2: Transplantation', 'Medicine', 'M3');

  -- Endocrinology Topics (M1 & M3)
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (endo_cat_id, 'Clinical Approach to Endocrine Disorders', 'Medicine', 'M1'),
    (endo_cat_id, 'Diabetes Mellitus 1: Definition & Classification', 'Medicine', 'M1'),
    (endo_cat_id, 'Diabetes Mellitus 2: Treatment', 'Medicine', 'M1'),
    (endo_cat_id, 'Diabetes Mellitus 3: Acute Complications', 'Medicine', 'M1'),
    (endo_cat_id, 'Diabetes Mellitus 4: Chronic Complications', 'Medicine', 'M1'),
    (endo_cat_id, 'Thyroid Diseases 1: Anatomy & Physiology', 'Medicine', 'M1'),
    (endo_cat_id, 'Thyroid Diseases 2: Thyrotoxicosis', 'Medicine', 'M1'),
    (endo_cat_id, 'Thyroid Diseases 3: Hypothyroidism', 'Medicine', 'M1'),
    (endo_cat_id, 'Congenital Adrenal Hyperplasia', 'Medicine', 'M3'),
    (endo_cat_id, 'Neuroendocrine Tumors', 'Medicine', 'M3'),
    (endo_cat_id, 'Endocrine Hypertension', 'Medicine', 'M3'),
    (endo_cat_id, 'Obesity', 'Medicine', 'M3'),
    (endo_cat_id, 'Prevention & Management of Diabetes Foot Disease', 'Medicine', 'M3'),
    (endo_cat_id, 'Lipid Metabolism and Disorders', 'Medicine', 'M3');

  -- Pulmonology Topics (M1 & M3)
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (pulmo_cat_id, 'Clinical Approach to Respiratory Disorders', 'Medicine', 'M1'),
    (pulmo_cat_id, 'Bronchial Asthma', 'Medicine', 'M1'),
    (pulmo_cat_id, 'Chronic Obstructive Airway Disease', 'Medicine', 'M1'),
    (pulmo_cat_id, 'Pneumonias', 'Medicine', 'M1'),
    (pulmo_cat_id, 'Suppurative Lung Diseases', 'Medicine', 'M1'),
    (pulmo_cat_id, 'Tuberculosis 1', 'Medicine', 'M1'),
    (pulmo_cat_id, 'Tuberculosis 2', 'Medicine', 'M1'),
    (pulmo_cat_id, 'Occupational Lung Diseases', 'Medicine', 'M1'),
    (pulmo_cat_id, 'Lung Cancers', 'Medicine', 'M1'),
    (pulmo_cat_id, 'Pulmonary Embolism', 'Medicine', 'M3'),
    (pulmo_cat_id, 'Interstitial & Infiltrative Lung Diseases', 'Medicine', 'M3'),
    (pulmo_cat_id, 'Respiratory Failure', 'Medicine', 'M3');

  -- Gastroenterology Topics (M1 & M3)
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (gastro_cat_id, 'Clinical Approach to GI Disorders', 'Medicine', 'M1'),
    (gastro_cat_id, 'Peptic Ulcer Disease', 'Medicine', 'M1'),
    (gastro_cat_id, 'Upper GI Bleeding', 'Medicine', 'M1'),
    (gastro_cat_id, 'Diarrhoeal Diseases I: Acute', 'Medicine', 'M1'),
    (gastro_cat_id, 'Diarrhoeal Diseases II: Chronic', 'Medicine', 'M1'),
    (gastro_cat_id, 'Acute Hepatitis', 'Medicine', 'M1'),
    (gastro_cat_id, 'Chronic Hepatitis', 'Medicine', 'M1'),
    (gastro_cat_id, 'Irritable Bowel Syndrome', 'Medicine', 'M1'),
    (gastro_cat_id, 'Primary Liver Cell Carcinoma', 'Medicine', 'M1'),
    (gastro_cat_id, 'Chronic Viral Hepatitis (B & C)', 'Medicine', 'M3'),
    (gastro_cat_id, 'Gastroesophageal Reflux Disease', 'Medicine', 'M3'),
    (gastro_cat_id, 'Liver Cirrhosis', 'Medicine', 'M3');

  -- Infectious Diseases Topics (M1 & M3)
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (infect_cat_id, 'Clinical Approach to Infectious Disease', 'Medicine', 'M1'),
    (infect_cat_id, 'Pyrexia of Unknown Origin', 'Medicine', 'M1'),
    (infect_cat_id, 'Malaria 1', 'Medicine', 'M1'),
    (infect_cat_id, 'Malaria 2', 'Medicine', 'M1'),
    (infect_cat_id, 'Salmonelosis', 'Medicine', 'M1'),
    (infect_cat_id, 'Schistosomiasis', 'Medicine', 'M1'),
    (infect_cat_id, 'Cholera', 'Medicine', 'M1'),
    (infect_cat_id, 'HIV 1', 'Medicine', 'M1'),
    (infect_cat_id, 'HIV 2', 'Medicine', 'M1'),
    (infect_cat_id, 'Classes of Antibiotics', 'Medicine', 'M3'),
    (infect_cat_id, 'Antibiotic Stewardship', 'Medicine', 'M3'),
    (infect_cat_id, 'Mechanisms of Antibiotic Resistance', 'Medicine', 'M3'),
    (infect_cat_id, 'Viral Haemorrhagic Fevers', 'Medicine', 'M3'),
    (infect_cat_id, 'CNS Opportunistic Infections in HIV', 'Medicine', 'M3'),
    (infect_cat_id, 'HIV/TB Co-Infection', 'Medicine', 'M3'),
    (infect_cat_id, 'Universal Standard Precautions', 'Medicine', 'M3'),
    (infect_cat_id, 'Hospital Acquired Infections', 'Medicine', 'M3');
END $$;

-- Step 8: Insert Surgery Topics from M2S2 and S3 Schedules
DO $$
DECLARE
  surgery_gen_id uuid;
  urology_id uuid;
  pediatric_id uuid;
  trauma_id uuid;
  hepato_id uuid;
  neuro_cat_id uuid;
  other_id uuid;
BEGIN
  -- Get category IDs
  SELECT id INTO surgery_gen_id FROM public.topic_categories WHERE category_name = 'Surgery General';
  SELECT id INTO urology_id FROM public.topic_categories WHERE category_name = 'Urology';
  SELECT id INTO pediatric_id FROM public.topic_categories WHERE category_name = 'Pediatric Surgery';
  SELECT id INTO trauma_id FROM public.topic_categories WHERE category_name = 'Trauma & Emergency';
  SELECT id INTO hepato_id FROM public.topic_categories WHERE category_name = 'Hepatobiliary';
  SELECT id INTO neuro_cat_id FROM public.topic_categories WHERE category_name = 'Neurology';
  SELECT id INTO other_id FROM public.topic_categories WHERE category_name = 'Other';

  -- General Surgery Topics
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (surgery_gen_id, 'Principles of Cancer Treatment', 'Surgery', 'M2S2'),
    (surgery_gen_id, 'Principles of Wound Healing', 'Surgery', 'S3'),
    (surgery_gen_id, 'Surgical Wounds: Classification & Complications', 'Surgery', 'S3'),
    (surgery_gen_id, 'Blood Transfusion and Complications', 'Surgery', 'S3'),
    (surgery_gen_id, 'Fluids and Electrolytes in Surgical Practice', 'Surgery', 'S3'),
    (surgery_gen_id, 'Nutrition in Surgery', 'Surgery', 'S3'),
    (surgery_gen_id, 'Gastrointestinal Fistulae', 'Surgery', 'M2S2'),
    (surgery_gen_id, 'Intestinal Obstruction', 'Surgery', 'S3'),
    (surgery_gen_id, 'Typhoid Perforation', 'Surgery', 'M2S2'),
    (surgery_gen_id, 'Acute Abdomen', 'Surgery', 'S3'),
    (surgery_gen_id, 'Surgery for Peptic Ulcer Disease', 'Surgery', 'M2S2'),
    (surgery_gen_id, 'Gastric Outlet Obstruction', 'Surgery', 'M2S2'),
    (surgery_gen_id, 'Gastric Ulcer and Cancer', 'Surgery', 'M2S2'),
    (surgery_gen_id, 'Oesophageal Diseases', 'Surgery', 'M2S2'),
    (surgery_gen_id, 'Breast Cancer', 'Surgery', 'M2S2'),
    (surgery_gen_id, 'Haemorrhoids', 'Surgery', 'M2S2'),
    (surgery_gen_id, 'Colorectal Cancers', 'Surgery', 'S3'),
    (surgery_gen_id, 'Superficial Skin Cancer', 'Surgery', 'S3'),
    (surgery_gen_id, 'Chronic Leg Ulcer', 'Surgery', 'S3'),
    (surgery_gen_id, 'Basic Surgical Skills', 'Surgery', 'M2S2'),
    (surgery_gen_id, 'Surgical Instrumentation', 'Surgery', 'S3'),
    (surgery_gen_id, 'Empyema Thoracis and Lung Abscess', 'Surgery', 'M2S2'),
    (surgery_gen_id, 'Intra-Abdominal Abscesses', 'Surgery', 'M2S2');

  -- Urology Topics
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (urology_id, 'Benign Prostatic Hyperplasia', 'Surgery', 'M2S2'),
    (urology_id, 'Prostate Cancer', 'Surgery', 'M2S2'),
    (urology_id, 'Bladder Cancers', 'Surgery', 'M2S2'),
    (urology_id, 'Renal Adenocarcinoma', 'Surgery', 'M2S2'),
    (urology_id, 'Urinary Stones', 'Surgery', 'M2S2'),
    (urology_id, 'Urethral Strictures', 'Surgery', 'M2S2'),
    (urology_id, 'Hydronephrosis and Hydroureters', 'Surgery', 'M2S2'),
    (urology_id, 'Obstructive Uropathy', 'Surgery', 'S3');

  -- Pediatric Surgery Topics
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (pediatric_id, 'Abdominal Masses in Children', 'Surgery', 'M2S2'),
    (pediatric_id, 'Spinal Dysraphism and Hydrocephalus', 'Surgery', 'M2S2'),
    (pediatric_id, 'Hydrocephalus', 'Surgery', 'S3'),
    (pediatric_id, 'Cleft Lip and Palate', 'Surgery', 'M2S2'),
    (pediatric_id, 'Anorectal Malformations', 'Surgery', 'M2S2'),
    (pediatric_id, 'Ambiguous Genitalia/Intersex', 'Surgery', 'M2S2'),
    (pediatric_id, 'Colostomy', 'Surgery', 'M2S2'),
    (pediatric_id, 'Biliary Atresia', 'Surgery', 'M2S2');

  -- Trauma & Emergency Topics
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (trauma_id, 'Head Injury', 'Surgery', 'M2S2'),
    (trauma_id, 'Burns: Causes, Treatment, and Complications', 'Surgery', 'M2S2'),
    (trauma_id, 'Trauma I: Triage & Resuscitation', 'Surgery', 'S3'),
    (trauma_id, 'Trauma II: Polytrauma Management', 'Surgery', 'S3'),
    (trauma_id, 'Spinal Cord Injury', 'Surgery', 'S3'),
    (trauma_id, 'Haemorrhage and Shock', 'Surgery', 'S3'),
    (trauma_id, 'The Unconscious Patient', 'Surgery', 'M2S2');

  -- Hepatobiliary Topics
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (hepato_id, 'Liver Abscess, Cyst and Tumours', 'Surgery', 'M2S2'),
    (hepato_id, 'Gallbladder Stones', 'Surgery', 'M2S2'),
    (hepato_id, 'Obstructive Jaundice', 'Surgery', 'M2S2'),
    (hepato_id, 'Pancreatitis and Complications', 'Surgery', 'M2S2'),
    (hepato_id, 'Pancreatic Pseudocyst', 'Surgery', 'M2S2'),
    (hepato_id, 'Portal Hypertension and Oesophageal Varices', 'Surgery', 'M2S2');

  -- Neurosurgery Topics
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (neuro_cat_id, 'Brain Tumours', 'Surgery', 'M2S2'),
    (neuro_cat_id, 'CNS Infections', 'Surgery', 'M2S2');

  -- Other Topics
  INSERT INTO public.topics (category_id, topic_title, specialty, level) VALUES
    (other_id, 'The Art of Communication in Surgery', 'Surgery', 'M2S2'),
    (other_id, 'Pheochromocytoma', 'Surgery', 'M2S2');
END $$;

-- Migration complete!
-- Topic library is now ready for use