import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SiteConfig, Appointment } from '../types';
import { defaultConfig, defaultAppointments } from '../data/defaultConfig';
import {
  fetchAppointmentsFromSupabase,
  saveAppointmentToSupabase,
  updateAppointmentInSupabase,
  deleteAppointmentFromSupabase,
  SUPABASE_PROJECT_ID
} from '../lib/supabase';

const CONFIG_KEY = 'dr_safeer_clinic_config_v9';
const APPOINTMENTS_KEY = 'dr_safeer_clinic_appointments_v2';

interface ConfigContextType {
  siteConfig: SiteConfig;
  appointments: Appointment[];
  updateConfig: (updater: (prev: SiteConfig) => SiteConfig) => void;
  resetConfigToDefault: () => void;
  addAppointment: (newApp: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => Promise<Appointment>;
  updateAppointmentStatus: (id: string, status: Appointment['status'], adminNotes?: string) => Promise<void>;
  deleteAppointment: (id: string) => Promise<void>;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  isBookingModalOpen: boolean;
  setIsBookingModalOpen: (open: boolean) => void;
  selectedServiceForBooking: string | null;
  setSelectedServiceForBooking: (serviceName: string | null) => void;
  openBookingModalWithService: (serviceName?: string) => void;
  
  // Supabase State & Operations
  isSupabaseConnected: boolean;
  isSyncingWithSupabase: boolean;
  supabaseError: string | null;
  supabaseProjectId: string;
  refreshSupabaseAppointments: () => Promise<void>;
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => {
    try {
      const saved = localStorage.getItem(CONFIG_KEY);
      if (saved) {
        return { ...defaultConfig, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error("Failed to load saved config from localStorage", e);
    }
    return defaultConfig;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem(APPOINTMENTS_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load saved appointments", e);
    }
    return defaultAppointments;
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string | null>(null);

  // Supabase Status
  const [isSupabaseConnected, setIsSupabaseConnected] = useState<boolean>(false);
  const [isSyncingWithSupabase, setIsSyncingWithSupabase] = useState<boolean>(false);
  const [supabaseError, setSupabaseError] = useState<string | null>(null);

  // Fetch from Supabase on mount
  const refreshSupabaseAppointments = useCallback(async () => {
    setIsSyncingWithSupabase(true);
    setSupabaseError(null);
    try {
      const { appointments: remoteAppointments, error } = await fetchAppointmentsFromSupabase();
      if (error) {
        setSupabaseError(error);
        setIsSupabaseConnected(false);
      } else {
        setIsSupabaseConnected(true);
        if (remoteAppointments) {
          // Merge local appointments with remote if any exist locally that aren't remote yet
          setAppointments(remoteAppointments);
        }
      }
    } catch (err: any) {
      setSupabaseError(err?.message || 'Failed to sync with Supabase');
      setIsSupabaseConnected(false);
    } finally {
      setIsSyncingWithSupabase(false);
    }
  }, []);

  useEffect(() => {
    refreshSupabaseAppointments();
  }, [refreshSupabaseAppointments]);

  // Persist local storage as cache / fallback
  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_KEY, JSON.stringify(siteConfig));
    } catch (e) {
      console.error("Failed to save site config", e);
    }
  }, [siteConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
    } catch (e) {
      console.error("Failed to save appointments", e);
    }
  }, [appointments]);

  const updateConfig = (updater: (prev: SiteConfig) => SiteConfig) => {
    setSiteConfig(prev => updater(prev));
  };

  const resetConfigToDefault = () => {
    setSiteConfig(defaultConfig);
    setAppointments(defaultAppointments);
    localStorage.removeItem(CONFIG_KEY);
    localStorage.removeItem(APPOINTMENTS_KEY);
  };

  const addAppointment = async (newApp: Omit<Appointment, 'id' | 'createdAt' | 'status'>): Promise<Appointment> => {
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const created: Appointment = {
      ...newApp,
      id: `SLP-2026-${randomCode}`,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    // Update local state first for instant responsiveness
    setAppointments(prev => [created, ...prev]);

    // Async save to Supabase
    try {
      const result = await saveAppointmentToSupabase(created);
      if (!result.success && result.error) {
        console.warn('Could not persist appointment to Supabase directly:', result.error);
        setSupabaseError(result.error);
      } else {
        setIsSupabaseConnected(true);
      }
    } catch (err: any) {
      console.error('Supabase save error:', err);
    }

    return created;
  };

  const updateAppointmentStatus = async (id: string, status: Appointment['status'], adminNotes?: string): Promise<void> => {
    setAppointments(prev =>
      prev.map(app => (app.id === id ? { ...app, status, ...(adminNotes !== undefined ? { adminNotes } : {}) } : app))
    );

    try {
      const result = await updateAppointmentInSupabase(id, status, adminNotes);
      if (!result.success && result.error) {
        setSupabaseError(result.error);
      }
    } catch (err) {
      console.error('Supabase update error:', err);
    }
  };

  const deleteAppointment = async (id: string): Promise<void> => {
    setAppointments(prev => prev.filter(app => app.id !== id));

    try {
      const result = await deleteAppointmentFromSupabase(id);
      if (!result.success && result.error) {
        setSupabaseError(result.error);
      }
    } catch (err) {
      console.error('Supabase delete error:', err);
    }
  };

  const openBookingModalWithService = (serviceName?: string) => {
    if (serviceName) {
      setSelectedServiceForBooking(serviceName);
    }
    setIsBookingModalOpen(true);
  };

  return (
    <ConfigContext.Provider
      value={{
        siteConfig,
        appointments,
        updateConfig,
        resetConfigToDefault,
        addAppointment,
        updateAppointmentStatus,
        deleteAppointment,
        isAdminOpen,
        setIsAdminOpen,
        isBookingModalOpen,
        setIsBookingModalOpen,
        selectedServiceForBooking,
        setSelectedServiceForBooking,
        openBookingModalWithService,
        isSupabaseConnected,
        isSyncingWithSupabase,
        supabaseError,
        supabaseProjectId: SUPABASE_PROJECT_ID,
        refreshSupabaseAppointments
      }}
    >
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }
  return context;
};
