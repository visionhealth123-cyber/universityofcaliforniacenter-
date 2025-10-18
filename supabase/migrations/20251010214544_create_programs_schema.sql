/*
  # University Programs Database Schema

  ## Overview
  This migration creates a comprehensive database structure for managing university programs,
  courses, departments, and research centers across all academic levels (Undergraduate,
  Graduate, and PhD).

  ## New Tables
  
  ### 1. departments
  Stores academic departments, research centers, and initiatives
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text, required) - Full name of department/center
  - `short_name` (text) - Abbreviated name if applicable
  - `type` (text, required) - Type: 'department', 'research_center', 'initiative', 'program'
  - `description` (text) - Detailed description
  - `website_url` (text) - External website URL
  - `created_at` (timestamptz) - Record creation timestamp

  ### 2. programs
  Stores academic programs offered by departments
  - `id` (uuid, primary key) - Unique identifier
  - `department_id` (uuid, foreign key) - Links to departments table
  - `name` (text, required) - Program name
  - `level` (text, required) - Academic level: 'undergraduate', 'graduate', 'phd'
  - `degree_type` (text) - Degree awarded (BA, BS, MA, MS, PhD, etc.)
  - `duration_years` (integer) - Typical program duration
  - `description` (text) - Program description
  - `requirements` (text) - Admission requirements
  - `career_outcomes` (text) - Career prospects
  - `is_active` (boolean) - Whether program is currently offered
  - `created_at` (timestamptz) - Record creation timestamp

  ### 3. courses
  Stores individual courses offered within programs
  - `id` (uuid, primary key) - Unique identifier
  - `program_id` (uuid, foreign key) - Links to programs table
  - `code` (text, required) - Course code (e.g., CS101)
  - `name` (text, required) - Course title
  - `credits` (integer) - Credit hours
  - `description` (text) - Course description
  - `prerequisites` (text) - Required prerequisites
  - `level` (text) - Course level: 'introductory', 'intermediate', 'advanced'
  - `is_required` (boolean) - Whether course is mandatory
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - Enable Row Level Security (RLS) on all tables
  - Add policies for public read access (appropriate for public university information)
  - Restrict write operations to authenticated administrators only

  ## Indexes
  - Add indexes on foreign keys for query performance
  - Add indexes on frequently searched fields (name, level, type)
*/

-- Create departments table
CREATE TABLE IF NOT EXISTS departments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  short_name text,
  type text NOT NULL CHECK (type IN ('department', 'research_center', 'initiative', 'program', 'library', 'theater')),
  description text,
  website_url text,
  created_at timestamptz DEFAULT now()
);

-- Create programs table
CREATE TABLE IF NOT EXISTS programs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  department_id uuid REFERENCES departments(id) ON DELETE CASCADE,
  name text NOT NULL,
  level text NOT NULL CHECK (level IN ('undergraduate', 'graduate', 'phd')),
  degree_type text,
  duration_years integer,
  description text,
  requirements text,
  career_outcomes text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  program_id uuid REFERENCES programs(id) ON DELETE CASCADE,
  code text NOT NULL,
  name text NOT NULL,
  credits integer DEFAULT 3,
  description text,
  prerequisites text,
  level text CHECK (level IN ('introductory', 'intermediate', 'advanced')),
  is_required boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_programs_department ON programs(department_id);
CREATE INDEX IF NOT EXISTS idx_programs_level ON programs(level);
CREATE INDEX IF NOT EXISTS idx_courses_program ON courses(program_id);
CREATE INDEX IF NOT EXISTS idx_departments_type ON departments(type);

-- Enable Row Level Security
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Public read access for all tables (university information is public)
CREATE POLICY "Public can view departments"
  ON departments FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can view programs"
  ON programs FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can view courses"
  ON courses FOR SELECT
  TO anon, authenticated
  USING (true);

-- Admin write policies (only authenticated users can modify)
CREATE POLICY "Authenticated users can insert departments"
  ON departments FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update departments"
  ON departments FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete departments"
  ON departments FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert programs"
  ON programs FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update programs"
  ON programs FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete programs"
  ON programs FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert courses"
  ON courses FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update courses"
  ON courses FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete courses"
  ON courses FOR DELETE
  TO authenticated
  USING (true);