import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Department {
  id: string;
  name: string;
  short_name: string | null;
  type: 'department' | 'research_center' | 'initiative' | 'program' | 'library' | 'theater';
  description: string | null;
  website_url: string | null;
  created_at: string;
}

export interface Program {
  id: string;
  department_id: string;
  name: string;
  level: 'undergraduate' | 'graduate' | 'phd';
  degree_type: string | null;
  duration_years: number | null;
  description: string | null;
  requirements: string | null;
  career_outcomes: string | null;
  is_active: boolean;
  created_at: string;
  departments?: Department;
}

export interface Course {
  id: string;
  program_id: string;
  code: string;
  name: string;
  credits: number;
  description: string | null;
  prerequisites: string | null;
  level: 'introductory' | 'intermediate' | 'advanced' | null;
  is_required: boolean;
  created_at: string;
}
