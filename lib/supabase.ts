import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  role: 'admin' | 'doctor' | 'user';
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

export type Doctor = {
  id: string;
  profile_id: string;
  specialization: string;
  experience_years: number;
  qualifications: string[];
  bio: string | null;
  consultation_fee: number;
  available_slots: any;
  rating: number;
  total_patients: number;
  created_at: string;
};

export type Appointment = {
  id: string;
  patient_id: string;
  doctor_id: string;
  appointment_date: string;
  appointment_time: string;
  duration_minutes: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  symptoms: string | null;
  notes: string | null;
  prescription: string | null;
  created_at: string;
  updated_at: string;
};
