import { createClient } from '@supabase/supabase-js';
import { Appointment } from '../types';

const metaEnv = (import.meta as any).env || {};

function sanitizeUrl(candidate?: any): string {
  const DEFAULT_URL = 'https://rygonwnvdepifjjqitxw.supabase.co';
  if (!candidate || typeof candidate !== 'string') return DEFAULT_URL;
  const trimmed = candidate.trim();
  try {
    const url = new URL(trimmed);
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      return trimmed;
    }
  } catch (e) {
    // invalid URL format
  }
  return DEFAULT_URL;
}

function sanitizeKey(candidate?: any): string {
  const DEFAULT_KEY = 'b659f8a5-f8e0-4486-a31f-ec847d3b8e64';
  if (!candidate || typeof candidate !== 'string' || !candidate.trim()) {
    return DEFAULT_KEY;
  }
  return candidate.trim();
}

const SUPABASE_URL = sanitizeUrl(metaEnv.VITE_SUPABASE_URL);
const SUPABASE_ANON_KEY = sanitizeKey(metaEnv.VITE_SUPABASE_ANON_KEY);

export const SUPABASE_PROJECT_ID = 'rygonwnvdepifjjqitxw';

let clientInstance: any;
try {
  clientInstance = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} catch (err) {
  console.error('Error creating Supabase client, using fallback:', err);
  clientInstance = createClient('https://rygonwnvdepifjjqitxw.supabase.co', 'b659f8a5-f8e0-4486-a31f-ec847d3b8e64');
}

export const supabase = clientInstance;

// Map Appointment object to Supabase database row format (supports both snake_case and camelCase columns)
export function mapAppointmentToSupabase(app: Appointment) {
  return {
    id: app.id,
    patient_name: app.patientName,
    parent_guardian_name: app.parentGuardianName || '',
    age: app.age,
    phone: app.phone,
    whatsapp: app.whatsapp,
    email: app.email || '',
    city: app.city,
    preferred_date: app.preferredDate,
    preferred_time: app.preferredTime,
    patient_type: app.patientType,
    consultation_type: app.consultationType,
    service_required: app.serviceRequired,
    preferred_language: app.preferredLanguage,
    additional_message: app.additionalMessage || '',
    status: app.status,
    created_at: app.createdAt,
    admin_notes: app.adminNotes || ''
  };
}

// Map database row back to frontend Appointment type
export function mapSupabaseToAppointment(row: any): Appointment {
  return {
    id: row.id,
    patientName: row.patient_name || row.patientName || '',
    parentGuardianName: row.parent_guardian_name || row.parentGuardianName || '',
    age: row.age || '',
    phone: row.phone || '',
    whatsapp: row.whatsapp || '',
    email: row.email || '',
    city: row.city || '',
    preferredDate: row.preferred_date || row.preferredDate || '',
    preferredTime: row.preferred_time || row.preferredTime || '',
    patientType: row.patient_type || row.patientType || 'New Patient',
    consultationType: row.consultation_type || row.consultationType || 'In-Person',
    serviceRequired: row.service_required || row.serviceRequired || '',
    preferredLanguage: row.preferred_language || row.preferredLanguage || 'English',
    additionalMessage: row.additional_message || row.additionalMessage || '',
    status: row.status || 'Pending',
    createdAt: row.created_at || row.createdAt || new Date().toISOString(),
    adminNotes: row.admin_notes || row.adminNotes || ''
  };
}

// Fetch all appointments from Supabase
export async function fetchAppointmentsFromSupabase(): Promise<{ appointments: Appointment[] | null; error: string | null }> {
  try {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase fetch error:', error.message);
      return { appointments: null, error: error.message };
    }

    if (data) {
      const mapped = data.map(mapSupabaseToAppointment);
      return { appointments: mapped, error: null };
    }

    return { appointments: [], error: null };
  } catch (err: any) {
    console.error('Error connecting to Supabase:', err);
    return { appointments: null, error: err?.message || 'Failed to connect to Supabase' };
  }
}

// Insert new appointment to Supabase
export async function saveAppointmentToSupabase(app: Appointment): Promise<{ success: boolean; error: string | null }> {
  try {
    const row = mapAppointmentToSupabase(app);
    const { error } = await supabase.from('appointments').insert([row]);

    if (error) {
      console.error('Error inserting appointment into Supabase:', error.message);
      return { success: false, error: error.message };
    }

    return { success: true, error: null };
  } catch (err: any) {
    console.error('Exception inserting appointment into Supabase:', err);
    return { success: false, error: err?.message || 'Network or database error' };
  }
}

// Update appointment status and admin notes in Supabase
export async function updateAppointmentInSupabase(
  id: string,
  status: Appointment['status'],
  adminNotes?: string
): Promise<{ success: boolean; error: string | null }> {
  try {
    const updates: any = { status };
    if (adminNotes !== undefined) {
      updates.admin_notes = adminNotes;
    }

    const { error } = await supabase
      .from('appointments')
      .update(updates)
      .eq('id', id);

    if (error) {
      console.error('Error updating appointment in Supabase:', error.message);
      return { success: false, error: error.message };
    }

    return { success: true, error: null };
  } catch (err: any) {
    console.error('Exception updating appointment in Supabase:', err);
    return { success: false, error: err?.message || 'Failed to update' };
  }
}

// Delete appointment from Supabase
export async function deleteAppointmentFromSupabase(id: string): Promise<{ success: boolean; error: string | null }> {
  try {
    const { error } = await supabase.from('appointments').delete().eq('id', id);

    if (error) {
      console.error('Error deleting appointment from Supabase:', error.message);
      return { success: false, error: error.message };
    }

    return { success: true, error: null };
  } catch (err: any) {
    console.error('Exception deleting appointment from Supabase:', err);
    return { success: false, error: err?.message || 'Failed to delete' };
  }
}

// SQL Query helper string to display in Admin Panel for easy setup if table doesn't exist
export const SUPABASE_SQL_SETUP = `
CREATE TABLE IF NOT EXISTS appointments (
  id TEXT PRIMARY KEY,
  patient_name TEXT NOT NULL,
  parent_guardian_name TEXT,
  age TEXT,
  phone TEXT,
  whatsapp TEXT,
  email TEXT,
  city TEXT,
  preferred_date TEXT,
  preferred_time TEXT,
  patient_type TEXT,
  consultation_type TEXT,
  service_required TEXT,
  preferred_language TEXT,
  additional_message TEXT,
  status TEXT DEFAULT 'Pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  admin_notes TEXT
);

-- Enable Row Level Security
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anonymous inserts and reads
CREATE POLICY "Allow public select on appointments" ON appointments FOR SELECT USING (true);
CREATE POLICY "Allow public insert on appointments" ON appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update on appointments" ON appointments FOR UPDATE USING (true);
CREATE POLICY "Allow public delete on appointments" ON appointments FOR DELETE USING (true);
`.trim();
