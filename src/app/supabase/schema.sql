-- ========================================================================================
-- KINZO ENTERPRISE PLATFORM - SUPABASE SCHEMA INITIALIZATION
-- Run this script in your Supabase SQL Editor to configure the backend
-- ========================================================================================

-- 1. ENUMS & EXTENSIONS
-- ========================================================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis"; -- For live location tracking

CREATE TYPE user_role AS ENUM ('student', 'parent', 'teacher', 'admin');
CREATE TYPE assignment_status AS ENUM ('pending', 'submitted', 'graded', 'overdue');
CREATE TYPE report_card_status AS ENUM ('draft', 'published');
CREATE TYPE sos_status AS ENUM ('active', 'resolved', 'false_alarm');

-- 2. TABLES
-- ========================================================================================

-- PROFILES (Extension of Supabase Auth)
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    role user_role NOT NULL DEFAULT 'student',
    unique_code TEXT UNIQUE,
    avatar_url TEXT,
    school_id UUID, -- For enterprise modular plugin architecture
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- PARENT-STUDENT LINK (Many-to-Many)
CREATE TABLE parent_student_links (
    parent_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    status TEXT DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    PRIMARY KEY (parent_id, student_id)
);

-- STUDY ROOMS
CREATE TABLE study_rooms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT,
    owner_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    is_active BOOLEAN DEFAULT true,
    max_participants INTEGER DEFAULT 10,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- STUDY ROOM PARTICIPANTS
CREATE TABLE study_room_participants (
    room_id UUID REFERENCES study_rooms(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    left_at TIMESTAMP WITH TIME ZONE,
    PRIMARY KEY (room_id, user_id)
);

-- ASSIGNMENTS (ERP)
CREATE TABLE assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    subject TEXT NOT NULL,
    teacher_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    due_date TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- STUDENT ASSIGNMENT STATUS
CREATE TABLE student_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    assignment_id UUID REFERENCES assignments(id) ON DELETE CASCADE,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    status assignment_status DEFAULT 'pending',
    score NUMERIC(5, 2),
    feedback TEXT,
    submitted_at TIMESTAMP WITH TIME ZONE,
    UNIQUE (assignment_id, student_id)
);

-- ATTENDANCE RECORDS (Real-time sync between Admin, Child, Parent)
CREATE TABLE attendance_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    school_id UUID, -- Links to admin's school
    admin_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    date DATE NOT NULL,
    status TEXT CHECK (status IN ('present', 'absent', 'late')) NOT NULL,
    notes TEXT,
    marked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE (student_id, date)
);

-- MARKS/GRADES RECORDS (Real-time sync)
CREATE TABLE marks_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    school_id UUID,
    admin_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    subject TEXT NOT NULL,
    exam_name TEXT NOT NULL,
    marks_obtained NUMERIC(6, 2) NOT NULL,
    total_marks NUMERIC(6, 2) NOT NULL,
    grade TEXT,
    remarks TEXT,
    exam_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- SCHOOL-STUDENT CONNECTIONS (Links children to admin servers)
CREATE TABLE school_student_connections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    school_id UUID NOT NULL, -- Admin's school/organization ID
    admin_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    student_name TEXT NOT NULL,
    student_email TEXT NOT NULL,
    class_section TEXT,
    roll_number TEXT,
    status TEXT DEFAULT 'active',
    connected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE (school_id, student_id)
);

-- LIVE LOCATIONS
CREATE TABLE live_locations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    location GEOGRAPHY(Point, 4326) NOT NULL,
    battery_level INTEGER CHECK (battery_level >= 0 AND battery_level <= 100),
    is_tracking BOOLEAN DEFAULT true,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- SOS ALERTS
CREATE TABLE sos_alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    location GEOGRAPHY(Point, 4326),
    status sos_status DEFAULT 'active',
    resolved_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    resolved_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- REPORT CARDS (PDF Automated)
CREATE TABLE report_cards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    term TEXT NOT NULL,
    academic_year TEXT NOT NULL,
    pdf_url TEXT,
    status report_card_status DEFAULT 'draft',
    ai_summary TEXT, -- Ava's generated insights
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    published_at TIMESTAMP WITH TIME ZONE
);

-- AI CHATBOT HISTORY (Ava)
CREATE TABLE ava_chat_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    role TEXT CHECK (role IN ('user', 'assistant')),
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);


-- 3. STORAGE BUCKETS
-- ========================================================================================
-- Note: Buckets must be created via Supabase Dashboard or API, but we define their RLS here
INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true) ON CONFLICT DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('report_cards', 'report_cards', false) ON CONFLICT DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('assignments', 'assignments', false) ON CONFLICT DO NOTHING;


-- 4. ROW LEVEL SECURITY (RLS) POLICIES
-- ========================================================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE parent_student_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE live_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE sos_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE report_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE ava_chat_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE marks_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE school_student_connections ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read their own profile, Parents can read their children's profiles, Teachers/Admins can read all
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Parents can view linked students" ON profiles FOR SELECT USING (
    id IN (SELECT student_id FROM parent_student_links WHERE parent_id = auth.uid())
);
CREATE POLICY "Teachers and admins can view all profiles" ON profiles FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('teacher', 'admin'))
);

-- Locations: Only parents can view their child's location
CREATE POLICY "Parents can view child location" ON live_locations FOR SELECT USING (
    student_id IN (SELECT student_id FROM parent_student_links WHERE parent_id = auth.uid())
);
CREATE POLICY "Students can update own location" ON live_locations FOR INSERT WITH CHECK (auth.uid() = student_id);

-- SOS Alerts: Parents and Teachers can view, Students can insert
CREATE POLICY "Parents can view child SOS" ON sos_alerts FOR SELECT USING (
    student_id IN (SELECT student_id FROM parent_student_links WHERE parent_id = auth.uid())
);
CREATE POLICY "Students can create SOS" ON sos_alerts FOR INSERT WITH CHECK (auth.uid() = student_id);

-- Assignments: Students can view assigned, Teachers can manage all
CREATE POLICY "Students can view assigned" ON student_assignments FOR SELECT USING (auth.uid() = student_id);
CREATE POLICY "Teachers can manage all assignments" ON assignments FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('teacher', 'admin'))
);

-- Report Cards: Students and Parents can view published ones
CREATE POLICY "Students and parents can view published report cards" ON report_cards FOR SELECT USING (
    status = 'published' AND (
        student_id = auth.uid() OR 
        student_id IN (SELECT student_id FROM parent_student_links WHERE parent_id = auth.uid())
    )
);

-- Ava Chat History: Users can only see their own chat history
CREATE POLICY "Users can manage own chat history" ON ava_chat_history FOR ALL USING (auth.uid() = user_id);

-- Attendance Records: Students can view own, Parents can view children's, Admins can manage all
CREATE POLICY "Students can view own attendance" ON attendance_records FOR SELECT USING (auth.uid() = student_id);
CREATE POLICY "Parents can view child attendance" ON attendance_records FOR SELECT USING (
    student_id IN (SELECT student_id FROM parent_student_links WHERE parent_id = auth.uid())
);
CREATE POLICY "Admins can manage all attendance" ON attendance_records FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Marks Records: Students can view own, Parents can view children's, Admins can manage all
CREATE POLICY "Students can view own marks" ON marks_records FOR SELECT USING (auth.uid() = student_id);
CREATE POLICY "Parents can view child marks" ON marks_records FOR SELECT USING (
    student_id IN (SELECT student_id FROM parent_student_links WHERE parent_id = auth.uid())
);
CREATE POLICY "Admins can manage all marks" ON marks_records FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- School-Student Connections: Students can view own connection, Admins can manage all
CREATE POLICY "Students can view own connection" ON school_student_connections FOR SELECT USING (auth.uid() = student_id);
CREATE POLICY "Admins can manage connections" ON school_student_connections FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Storage Policies
CREATE POLICY "Avatar images are publicly accessible" ON storage.objects FOR SELECT USING (bucket_id = 'avatars');
CREATE POLICY "Users can upload their own avatar" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'avatars' AND auth.uid() = owner);

CREATE POLICY "Users can access their own report cards" ON storage.objects FOR SELECT USING (
    bucket_id = 'report_cards' AND (
        EXISTS (SELECT 1 FROM report_cards WHERE pdf_url = name AND student_id = auth.uid()) OR
        EXISTS (SELECT 1 FROM report_cards WHERE pdf_url = name AND student_id IN (SELECT student_id FROM parent_student_links WHERE parent_id = auth.uid()))
    )
);

-- 5. EDGE FUNCTIONS (RPC Triggers)
-- ========================================================================================
-- Function to auto-create user profile after signup
CREATE OR REPLACE FUNCTION generate_unique_code() RETURNS TEXT AS $$
DECLARE
  chars TEXT := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  result TEXT := '';
  i INTEGER := 0;
  done BOOLEAN := FALSE;
BEGIN
  WHILE NOT done LOOP
    result := '';
    FOR i IN 1..8 LOOP
      result := result || substr(chars, floor(random() * 36 + 1)::integer, 1);
    END LOOP;
    -- check if unique
    IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE unique_code = result) THEN
      done := TRUE;
    END IF;
  END LOOP;
  RETURN result;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, unique_code)
  VALUES (
    new.id, 
    new.email, 
    COALESCE(new.raw_user_meta_data->>'full_name', 'User'),
    CASE WHEN new.raw_user_meta_data->>'role' = 'parent' THEN 'parent'::user_role ELSE 'student'::user_role END,
    generate_unique_code()
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();