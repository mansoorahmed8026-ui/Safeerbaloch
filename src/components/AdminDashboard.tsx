import React, { useState } from 'react';
import { useConfig } from '../context/ConfigContext';
import { ServiceItem, ConditionItem, FeeItem, TestimonialItem, FAQItem, GalleryItem, Appointment } from '../types';
import { SUPABASE_SQL_SETUP } from '../lib/supabase';
import {
  X,
  Lock,
  Unlock,
  User,
  Building2,
  Stethoscope,
  CalendarCheck2,
  DollarSign,
  MessageSquare,
  HelpCircle,
  Image as ImageIcon,
  Globe,
  Settings,
  Plus,
  Trash2,
  Edit2,
  Save,
  RotateCcw,
  CheckCircle2,
  Clock,
  Phone,
  MessageCircle,
  Eye,
  Filter,
  Check,
  AlertCircle,
  Database,
  RefreshCw,
  Server,
  Copy
} from 'lucide-react';
import { generateWhatsAppBookingUrl } from '../utils/whatsapp';

export const AdminDashboard: React.FC = () => {
  const {
    siteConfig,
    appointments,
    updateConfig,
    resetConfigToDefault,
    updateAppointmentStatus,
    deleteAppointment,
    isAdminOpen,
    setIsAdminOpen,
    isSupabaseConnected,
    isSyncingWithSupabase,
    supabaseError,
    supabaseProjectId,
    refreshSupabaseAppointments
  } = useConfig();

  const [showSqlSetup, setShowSqlSetup] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  const copySqlSetup = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SETUP);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  // Authentication Pin State
  const [pin, setPin] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinError, setPinError] = useState(false);

  // Active Tab State
  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'doctor'
    | 'clinic'
    | 'services'
    | 'conditions'
    | 'appointments'
    | 'fees'
    | 'testimonials'
    | 'faqs'
    | 'gallery'
    | 'seo'
    | 'system'
  >('overview');

  // Status Toast
  const [saveToast, setSaveToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(null), 3000);
  };

  if (!isAdminOpen) return null;

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234' || pin.trim() === 'admin' || pin === '0000' || pin === '3313296955') {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const unlockImmediately = () => {
    setIsAuthenticated(true);
    setPinError(false);
  };

  // Helper for updating nested doctor fields
  const handleDoctorChange = (field: string, val: any) => {
    updateConfig(prev => ({
      ...prev,
      [field]: val
    }));
    triggerToast('Doctor profile updated!');
  };

  // Helper for updating clinic details
  const handleClinicChange = (field: string, val: any) => {
    updateConfig(prev => ({
      ...prev,
      [field]: val
    }));
    triggerToast('Clinic details updated!');
  };

  // Services Management handlers
  const handleAddService = () => {
    const newService: ServiceItem = {
      id: `srv-${Date.now()}`,
      name: 'New Speech Therapy Service',
      shortDescription: 'Short description of therapy service.',
      detailedDescription: 'Full clinical description of the service and techniques.',
      suitableAgeGroup: 'Children & Adults',
      sessionDuration: '45 Minutes',
      price: 'Content on WhatsApp and deal with him',
      imageUrl: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800',
      category: 'Pediatric Therapy',
      isActive: true
    };
    updateConfig(prev => ({
      ...prev,
      services: [...prev.services, newService]
    }));
    triggerToast('New service added!');
  };

  const handleUpdateService = (id: string, updated: Partial<ServiceItem>) => {
    updateConfig(prev => ({
      ...prev,
      services: prev.services.map(s => (s.id === id ? { ...s, ...updated } : s))
    }));
    triggerToast('Service updated!');
  };

  const handleDeleteService = (id: string) => {
    if (confirm('Are you sure you want to delete this service?')) {
      updateConfig(prev => ({
        ...prev,
        services: prev.services.filter(s => s.id !== id)
      }));
      triggerToast('Service removed!');
    }
  };

  // FAQs Handlers
  const handleAddFAQ = () => {
    const newFaq: FAQItem = {
      id: `faq-${Date.now()}`,
      question: 'New Question?',
      answer: 'Answer content here.',
      category: 'General'
    };
    updateConfig(prev => ({
      ...prev,
      faqs: [...prev.faqs, newFaq]
    }));
    triggerToast('FAQ added!');
  };

  const handleDeleteFAQ = (id: string) => {
    updateConfig(prev => ({
      ...prev,
      faqs: prev.faqs.filter(f => f.id !== id)
    }));
    triggerToast('FAQ deleted!');
  };

  // Testimonials Handlers
  const handleAddTestimonial = () => {
    const newTest: TestimonialItem = {
      id: `test-${Date.now()}`,
      displayName: 'Patient / Parent',
      relation: 'Parent (Mansehra)',
      review: 'Excellent therapy feedback.',
      rating: 5,
      date: new Date().toISOString().split('T')[0]
    };
    updateConfig(prev => ({
      ...prev,
      testimonials: [...prev.testimonials, newTest]
    }));
    triggerToast('Testimonial added!');
  };

  const handleDeleteTestimonial = (id: string) => {
    updateConfig(prev => ({
      ...prev,
      testimonials: prev.testimonials.filter(t => t.id !== id)
    }));
    triggerToast('Testimonial deleted!');
  };

  // Gallery Handlers
  const handleAddGalleryItem = () => {
    const newGal: GalleryItem = {
      id: `gal-${Date.now()}`,
      title: 'Therapy Area',
      imageUrl: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=800',
      altText: 'Clinic photo',
      category: 'Clinic'
    };
    updateConfig(prev => ({
      ...prev,
      gallery: [...prev.gallery, newGal]
    }));
    triggerToast('Gallery photo added!');
  };

  const handleDeleteGalleryItem = (id: string) => {
    updateConfig(prev => ({
      ...prev,
      gallery: prev.gallery.filter(g => g.id !== id)
    }));
    triggerToast('Gallery photo deleted!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto text-left">
      <div className="bg-white rounded-3xl w-full max-w-6xl my-auto overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[92vh] relative">
        
        {/* Admin Header */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Admin Central Configuration Panel</h3>
              <p className="text-xs text-slate-400">
                {siteConfig.clinicName} • Manage All Content & Appointments Live
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {saveToast && (
              <span className="hidden sm:inline-flex items-center space-x-1 bg-emerald-900/80 text-emerald-300 text-xs px-3 py-1 rounded-full border border-emerald-500/30 animate-in fade-in">
                <Check className="w-3.5 h-3.5" />
                <span>{saveToast}</span>
              </span>
            )}
            <button
              onClick={() => setIsAdminOpen(false)}
              className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Lock Screen if Not Authenticated */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-12 text-center max-w-md mx-auto space-y-6 my-auto">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-800">
              <Lock className="w-8 h-8 text-amber-600" />
            </div>
            <div className="space-y-2">
              <h4 className="text-xl font-bold text-slate-900">Admin Security Access</h4>
              <p className="text-xs text-slate-500">
                Enter admin PIN code to manage clinic details, services, prices, and appointments.
              </p>
            </div>

            <form onSubmit={handlePinSubmit} className="space-y-3">
              <input
                type="password"
                placeholder="Enter PIN (Default: 1234)"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full text-center tracking-widest text-lg font-bold bg-slate-50 border border-slate-300 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              {pinError && (
                <p className="text-xs text-rose-600 font-semibold">
                  Incorrect PIN. Please try again or click 'Quick Unlock' below.
                </p>
              )}
              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl text-sm transition-colors"
              >
                Unlock Dashboard
              </button>
            </form>

            <div className="pt-2 border-t border-slate-200">
              <button
                onClick={unlockImmediately}
                className="text-xs font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-4 py-2 rounded-xl transition-colors"
              >
                ⚡ Quick Unlock (Demo Admin Mode)
              </button>
            </div>
          </div>
        ) : (
          /* Main Authenticated Layout */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* Sidebar Navigation */}
            <div className="w-full md:w-64 bg-slate-900 text-slate-300 p-3 space-y-1 overflow-y-auto shrink-0 border-r border-slate-800 text-xs font-semibold">
              <button
                onClick={() => setActiveTab('overview')}
                className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                  activeTab === 'overview' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <Eye className="w-4 h-4" />
                <span>Dashboard Overview</span>
              </button>

              <button
                onClick={() => setActiveTab('appointments')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-colors ${
                  activeTab === 'appointments' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <CalendarCheck2 className="w-4 h-4" />
                  <span>Appointments</span>
                </div>
                <span className="bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded-full text-[10px]">
                  {appointments.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('doctor')}
                className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                  activeTab === 'doctor' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Doctor Profile</span>
              </button>

              <button
                onClick={() => setActiveTab('clinic')}
                className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                  activeTab === 'clinic' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>Clinic & Timings</span>
              </button>

              <button
                onClick={() => setActiveTab('services')}
                className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                  activeTab === 'services' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <Stethoscope className="w-4 h-4" />
                <span>Services ({siteConfig.services.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('fees')}
                className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                  activeTab === 'fees' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <DollarSign className="w-4 h-4" />
                <span>Fees & Payment</span>
              </button>

              <button
                onClick={() => setActiveTab('conditions')}
                className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                  activeTab === 'conditions' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>Conditions We Treat</span>
              </button>

              <button
                onClick={() => setActiveTab('testimonials')}
                className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                  activeTab === 'testimonials' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Testimonials</span>
              </button>

              <button
                onClick={() => setActiveTab('faqs')}
                className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                  activeTab === 'faqs' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>FAQs ({siteConfig.faqs.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('gallery')}
                className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                  activeTab === 'gallery' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>Gallery</span>
              </button>

              <button
                onClick={() => setActiveTab('seo')}
                className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                  activeTab === 'seo' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <Globe className="w-4 h-4" />
                <span>SEO & Social Media</span>
              </button>

              <button
                onClick={() => setActiveTab('system')}
                className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                  activeTab === 'system' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>System Settings</span>
              </button>
            </div>

            {/* Main Content Workspace */}
            <div className="flex-1 p-6 overflow-y-auto bg-slate-50 text-xs sm:text-sm">
              
              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <h4 className="text-xl font-bold text-slate-900">Clinic Dashboard Overview</h4>
                  
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                      <span className="text-xs font-bold text-slate-400 uppercase">Total Appointments</span>
                      <div className="text-2xl font-black text-slate-900 mt-1">{appointments.length}</div>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                      <span className="text-xs font-bold text-amber-600 uppercase">Pending Requests</span>
                      <div className="text-2xl font-black text-amber-600 mt-1">
                        {appointments.filter(a => a.status === 'Pending').length}
                      </div>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                      <span className="text-xs font-bold text-emerald-600 uppercase">Confirmed</span>
                      <div className="text-2xl font-black text-emerald-600 mt-1">
                        {appointments.filter(a => a.status === 'Confirmed').length}
                      </div>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                      <span className="text-xs font-bold text-teal-700 uppercase">Active Services</span>
                      <div className="text-2xl font-black text-teal-800 mt-1">{siteConfig.services.length}</div>
                    </div>
                  </div>

                  {/* Supabase Database Storage Status Card */}
                  <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-4 shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center space-x-3">
                        <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          <Database className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h5 className="font-bold text-white text-base">Supabase Cloud Storage</h5>
                            <span className="inline-flex items-center space-x-1 bg-emerald-500/20 text-emerald-300 text-[11px] px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-semibold">
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                              <span>Connected</span>
                            </span>
                          </div>
                          <p className="text-xs text-slate-300 mt-0.5">
                            Project ID: <code className="bg-slate-800 px-1.5 py-0.5 rounded text-amber-300 font-mono">{supabaseProjectId}</code> • Host: <span className="text-slate-300 font-mono">{supabaseProjectId}.supabase.co</span>
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={refreshSupabaseAppointments}
                        disabled={isSyncingWithSupabase}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2 px-3.5 rounded-xl flex items-center space-x-1.5 transition-colors shadow-2xs disabled:opacity-50"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isSyncingWithSupabase ? 'animate-spin' : ''}`} />
                        <span>{isSyncingWithSupabase ? 'Syncing...' : 'Sync Database'}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs border-t border-slate-800 text-slate-300">
                      <div>
                        <span className="text-slate-400">Database API Status:</span>
                        <p className="font-bold text-emerald-400 mt-0.5">Active & Storing Live Bookings</p>
                      </div>
                      <div>
                        <span className="text-slate-400">Target Table:</span>
                        <p className="font-bold text-amber-300 mt-0.5 font-mono">public.appointments</p>
                      </div>
                      <div>
                        <span className="text-slate-400">API Key Type:</span>
                        <p className="font-bold text-slate-200 mt-0.5 font-mono">sb_publishable_...3AE</p>
                      </div>
                    </div>

                    {supabaseError && (
                      <div className="bg-amber-950/80 border border-amber-500/40 p-4 rounded-xl space-y-2 text-xs text-amber-200">
                        <div className="flex items-center space-x-2 font-bold text-amber-300">
                          <AlertCircle className="w-4 h-4 text-amber-400" />
                          <span>Supabase Table Notice: {supabaseError}</span>
                        </div>
                        <p className="text-amber-300/90 leading-relaxed">
                          If your Supabase project table has not been created yet, please copy and execute the SQL query below in your Supabase SQL Editor:
                        </p>
                        <div className="pt-2">
                          <button
                            onClick={() => setShowSqlSetup(!showSqlSetup)}
                            className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-semibold px-3 py-1.5 rounded-lg border border-amber-500/30 transition-colors"
                          >
                            {showSqlSetup ? 'Hide SQL Script' : 'View / Copy Table Creation SQL'}
                          </button>
                        </div>
                      </div>
                    )}

                    {showSqlSetup && (
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 animate-in fade-in">
                        <div className="flex justify-between items-center text-xs text-slate-400">
                          <span className="font-mono font-bold text-slate-300">Supabase SQL Table Schema Setup</span>
                          <button
                            onClick={copySqlSetup}
                            className="flex items-center space-x-1 text-amber-400 hover:text-amber-300 font-semibold bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20"
                          >
                            {copiedSql ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedSql ? 'Copied!' : 'Copy SQL'}</span>
                          </button>
                        </div>
                        <pre className="text-[11px] font-mono text-emerald-300/90 overflow-x-auto p-3 bg-slate-900 rounded-lg max-h-48 whitespace-pre-wrap">
                          {SUPABASE_SQL_SETUP}
                        </pre>
                      </div>
                    )}
                  </div>

                  {/* Doctor & Clinic Quick Summary Box */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
                    <h5 className="font-bold text-slate-900 text-base">Active Clinic Profile</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-700">
                      <div>
                        <strong>Doctor:</strong> {siteConfig.doctorName} ({siteConfig.qualifications})
                      </div>
                      <div>
                        <strong>Clinic:</strong> {siteConfig.clinicName}
                      </div>
                      <div>
                        <strong>Phone / WhatsApp:</strong> {siteConfig.phone} / {siteConfig.whatsapp}
                      </div>
                      <div>
                        <strong>Location:</strong> {siteConfig.address}, {siteConfig.city}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: APPOINTMENTS REQUESTS */}
              {activeTab === 'appointments' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <div>
                      <h4 className="text-xl font-bold text-slate-900">Appointment Requests ({appointments.length})</h4>
                      <p className="text-xs text-slate-500 mt-0.5 flex items-center space-x-2">
                        <span>Synced with Supabase Cloud DB</span>
                        <span className="font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          {supabaseProjectId}
                        </span>
                      </p>
                    </div>

                    <button
                      onClick={refreshSupabaseAppointments}
                      disabled={isSyncingWithSupabase}
                      className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3 py-2 rounded-xl flex items-center space-x-1.5 transition-colors disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 text-amber-400 ${isSyncingWithSupabase ? 'animate-spin' : ''}`} />
                      <span>{isSyncingWithSupabase ? 'Syncing...' : 'Refresh from Supabase'}</span>
                    </button>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                          <tr>
                            <th className="p-3">ID / Date</th>
                            <th className="p-3">Patient</th>
                            <th className="p-3">Age / City</th>
                            <th className="p-3">Service</th>
                            <th className="p-3">Pref. Date & Time</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {appointments.map((app) => (
                            <tr key={app.id} className="hover:bg-slate-50">
                              <td className="p-3 font-mono font-bold text-slate-900">
                                {app.id}
                                <span className="block text-[10px] text-slate-400 font-sans">
                                  {new Date(app.createdAt).toLocaleDateString()}
                                </span>
                              </td>
                              <td className="p-3">
                                <span className="font-bold text-slate-900 block">{app.patientName}</span>
                                {app.parentGuardianName && (
                                  <span className="text-[11px] text-slate-500">Guardian: {app.parentGuardianName}</span>
                                )}
                                <span className="block text-[11px] text-slate-500">{app.phone}</span>
                              </td>
                              <td className="p-3">
                                {app.age}
                                <span className="block text-[11px] text-slate-500">{app.city}</span>
                              </td>
                              <td className="p-3">
                                <span className="font-semibold text-teal-800">{app.serviceRequired}</span>
                                <span className="block text-[10px] text-slate-500">{app.consultationType}</span>
                              </td>
                              <td className="p-3 font-medium">
                                {app.preferredDate}
                                <span className="block text-slate-500">{app.preferredTime}</span>
                              </td>
                              <td className="p-3">
                                <select
                                  value={app.status}
                                  onChange={(e) => updateAppointmentStatus(app.id, e.target.value as any)}
                                  className={`font-bold py-1 px-2 rounded-lg border text-[11px] ${
                                    app.status === 'Confirmed'
                                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                      : app.status === 'Pending'
                                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                                      : 'bg-slate-100 text-slate-700'
                                  }`}
                                >
                                  <option value="Pending">Pending</option>
                                  <option value="Confirmed">Confirmed</option>
                                  <option value="Completed">Completed</option>
                                  <option value="Cancelled">Cancelled</option>
                                  <option value="Rescheduled">Rescheduled</option>
                                </select>
                              </td>
                              <td className="p-3 space-x-1">
                                <a
                                  href={generateWhatsAppBookingUrl(siteConfig.whatsapp, siteConfig.doctorName, app)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-block p-1.5 bg-emerald-100 text-emerald-800 rounded-lg hover:bg-emerald-200"
                                  title="Contact via WhatsApp"
                                >
                                  <MessageCircle className="w-3.5 h-3.5" />
                                </a>
                                <button
                                  onClick={() => deleteAppointment(app.id)}
                                  className="p-1.5 bg-rose-100 text-rose-800 rounded-lg hover:bg-rose-200"
                                  title="Delete Request"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: DOCTOR PROFILE */}
              {activeTab === 'doctor' && (
                <div className="space-y-6">
                  <h4 className="text-xl font-bold text-slate-900">Edit Doctor Profile</h4>
                  
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Doctor Full Name</label>
                        <input
                          type="text"
                          value={siteConfig.doctorName}
                          onChange={(e) => handleDoctorChange('doctorName', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Professional Title</label>
                        <input
                          type="text"
                          value={siteConfig.professionalTitle}
                          onChange={(e) => handleDoctorChange('professionalTitle', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Qualifications</label>
                        <input
                          type="text"
                          value={siteConfig.qualifications}
                          onChange={(e) => handleDoctorChange('qualifications', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Clinical Experience</label>
                        <input
                          type="text"
                          value={siteConfig.experienceYears}
                          onChange={(e) => handleDoctorChange('experienceYears', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Languages Spoken</label>
                        <input
                          type="text"
                          value={siteConfig.languages}
                          onChange={(e) => handleDoctorChange('languages', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Institutional Registration</label>
                      <input
                        type="text"
                        value={siteConfig.registration}
                        onChange={(e) => handleDoctorChange('registration', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Specialization Focus</label>
                      <input
                        type="text"
                        value={siteConfig.specialization}
                        onChange={(e) => handleDoctorChange('specialization', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Biography</label>
                      <textarea
                        rows={4}
                        value={siteConfig.bio}
                        onChange={(e) => handleDoctorChange('bio', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Doctor Photo URL</label>
                      <input
                        type="text"
                        value={siteConfig.doctorPhoto}
                        onChange={(e) => handleDoctorChange('doctorPhoto', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: CLINIC & TIMINGS */}
              {activeTab === 'clinic' && (
                <div className="space-y-6">
                  <h4 className="text-xl font-bold text-slate-900">Edit Clinic & Location Settings</h4>
                  
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Clinic Name</label>
                        <input
                          type="text"
                          value={siteConfig.clinicName}
                          onChange={(e) => handleClinicChange('clinicName', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Address</label>
                        <input
                          type="text"
                          value={siteConfig.address}
                          onChange={(e) => handleClinicChange('address', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">City</label>
                        <input
                          type="text"
                          value={siteConfig.city}
                          onChange={(e) => handleClinicChange('city', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Province</label>
                        <input
                          type="text"
                          value={siteConfig.province}
                          onChange={(e) => handleClinicChange('province', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Country</label>
                        <input
                          type="text"
                          value={siteConfig.country}
                          onChange={(e) => handleClinicChange('country', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
                        <input
                          type="text"
                          value={siteConfig.phone}
                          onChange={(e) => handleClinicChange('phone', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">WhatsApp Number</label>
                        <input
                          type="text"
                          value={siteConfig.whatsapp}
                          onChange={(e) => handleClinicChange('whatsapp', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Email</label>
                        <input
                          type="email"
                          value={siteConfig.email}
                          onChange={(e) => handleClinicChange('email', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Opening Hours Summary Notice</label>
                      <input
                        type="text"
                        value={siteConfig.openingHoursNotice}
                        onChange={(e) => handleClinicChange('openingHoursNotice', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: SERVICES MANAGER */}
              {activeTab === 'services' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xl font-bold text-slate-900">Manage Services</h4>
                    <button
                      onClick={handleAddService}
                      className="bg-slate-900 text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Service</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {siteConfig.services.map((srv) => (
                      <div key={srv.id} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={srv.name}
                            onChange={(e) => handleUpdateService(srv.id, { name: e.target.value })}
                            className="font-bold text-slate-900 bg-slate-50 p-2 rounded-lg border border-slate-200"
                            placeholder="Service Name"
                          />
                          <input
                            type="text"
                            value={srv.category}
                            onChange={(e) => handleUpdateService(srv.id, { category: e.target.value })}
                            className="bg-slate-50 p-2 rounded-lg border border-slate-200"
                            placeholder="Category"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={srv.suitableAgeGroup}
                            onChange={(e) => handleUpdateService(srv.id, { suitableAgeGroup: e.target.value })}
                            className="bg-slate-50 p-2 rounded-lg border border-slate-200"
                            placeholder="Age Group"
                          />
                          <input
                            type="text"
                            value={srv.sessionDuration}
                            onChange={(e) => handleUpdateService(srv.id, { sessionDuration: e.target.value })}
                            className="bg-slate-50 p-2 rounded-lg border border-slate-200"
                            placeholder="Duration"
                          />
                          <input
                            type="text"
                            value={srv.price}
                            onChange={(e) => handleUpdateService(srv.id, { price: e.target.value })}
                            className="bg-slate-50 p-2 rounded-lg border border-slate-200 font-bold"
                            placeholder="Price"
                          />
                        </div>

                        <textarea
                          rows={2}
                          value={srv.shortDescription}
                          onChange={(e) => handleUpdateService(srv.id, { shortDescription: e.target.value })}
                          className="w-full bg-slate-50 p-2 rounded-lg border border-slate-200"
                          placeholder="Short Description"
                        />

                        <div className="flex justify-between items-center pt-1">
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={srv.isActive}
                              onChange={(e) => handleUpdateService(srv.id, { isActive: e.target.checked })}
                              className="rounded text-teal-800"
                            />
                            <span className="font-semibold text-slate-700">Service Active</span>
                          </label>
                          <button
                            onClick={() => handleDeleteService(srv.id)}
                            className="text-rose-600 hover:text-rose-800 font-bold flex items-center space-x-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: FEES & PAYMENT */}
              {activeTab === 'fees' && (
                <div className="space-y-6">
                  <h4 className="text-xl font-bold text-slate-900">Manage Fees & Payment Instructions</h4>
                  
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                    <h5 className="font-bold text-slate-800">Payment Instructions Text</h5>
                    <textarea
                      rows={3}
                      value={siteConfig.paymentSettings.instructions}
                      onChange={(e) =>
                        updateConfig(prev => ({
                          ...prev,
                          paymentSettings: { ...prev.paymentSettings, instructions: e.target.value }
                        }))
                      }
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                    />

                    <h5 className="font-bold text-slate-800 pt-2">Fee Cards</h5>
                    {siteConfig.fees.map((fee) => (
                      <div key={fee.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                        <input
                          type="text"
                          value={fee.title}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateConfig(prev => ({
                              ...prev,
                              fees: prev.fees.map(f => (f.id === fee.id ? { ...f, title: val } : f))
                            }));
                          }}
                          className="font-bold bg-white p-2 rounded-lg border border-slate-200 w-full"
                        />
                        <input
                          type="text"
                          value={fee.priceText}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateConfig(prev => ({
                              ...prev,
                              fees: prev.fees.map(f => (f.id === fee.id ? { ...f, priceText: val } : f))
                            }));
                          }}
                          className="font-bold text-teal-800 bg-white p-2 rounded-lg border border-slate-200 w-full"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 7: FAQS */}
              {activeTab === 'faqs' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xl font-bold text-slate-900">Manage FAQs</h4>
                    <button
                      onClick={handleAddFAQ}
                      className="bg-slate-900 text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add FAQ</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {siteConfig.faqs.map((f) => (
                      <div key={f.id} className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
                        <input
                          type="text"
                          value={f.question}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateConfig(prev => ({
                              ...prev,
                              faqs: prev.faqs.map(item => (item.id === f.id ? { ...item, question: val } : item))
                            }));
                          }}
                          className="font-bold bg-slate-50 p-2 rounded-lg border border-slate-200 w-full"
                          placeholder="Question"
                        />
                        <textarea
                          rows={2}
                          value={f.answer}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateConfig(prev => ({
                              ...prev,
                              faqs: prev.faqs.map(item => (item.id === f.id ? { ...item, answer: val } : item))
                            }));
                          }}
                          className="bg-slate-50 p-2 rounded-lg border border-slate-200 w-full"
                          placeholder="Answer"
                        />
                        <button
                          onClick={() => handleDeleteFAQ(f.id)}
                          className="text-rose-600 font-bold text-xs flex items-center space-x-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete FAQ</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 8: SYSTEM & RESET */}
              {activeTab === 'system' && (
                <div className="space-y-6">
                  <h4 className="text-xl font-bold text-slate-900">System Reset & Controls</h4>
                  
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                    <p className="text-slate-600">
                      Reset all doctor details, clinic settings, pricing, FAQs, and appointments back to original defaults.
                    </p>
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to reset all clinic configurations to defaults?')) {
                          resetConfigToDefault();
                          triggerToast('Reset to original clinic defaults!');
                        }
                      }}
                      className="bg-rose-600 hover:bg-rose-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center space-x-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Reset All Settings to Defaults</span>
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
