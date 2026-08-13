import React, { useState } from 'react';
import { useConfig } from '../context/ConfigContext';
import { ShieldCheck, MapPin, Phone, MessageCircle, Mail, Clock, Lock, AlertTriangle, X } from 'lucide-react';
import { generateWhatsAppDirectChatUrl } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const { siteConfig, setIsAdminOpen, openBookingModalWithService } = useConfig();
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  const whatsappUrl = generateWhatsAppDirectChatUrl(
    siteConfig.whatsapp,
    siteConfig.doctorName
  );

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-24 sm:pb-12 border-t border-slate-900 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand & Doctor Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue-700 flex items-center justify-center text-white overflow-hidden border border-blue-500/30">
                {siteConfig.clinicLogo ? (
                  <img
                    src={siteConfig.clinicLogo}
                    alt={siteConfig.clinicName}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <ShieldCheck className="w-5 h-5 text-blue-200" />
                )}
              </div>
              <div>
                <span className="block text-lg font-bold text-white leading-tight">
                  {siteConfig.clinicName}
                </span>
                <span className="block text-xs text-amber-300 font-medium">
                  {siteConfig.doctorName} ({siteConfig.qualifications})
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Dedicated speech-language pathology clinic in {siteConfig.city}, KPK, providing evidence-based speech delay therapy, stuttering management, articulation, and adult communication rehabilitation.
            </p>

            <div className="pt-1 flex items-center space-x-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 p-2.5 rounded-xl transition-colors border border-teal-500/30"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="bg-slate-800 hover:bg-slate-700 text-blue-300 p-2.5 rounded-xl transition-colors border border-slate-700"
                title="Call Clinic"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                onClick={() => setIsAdminOpen(true)}
                className="bg-slate-800 hover:bg-slate-700 text-amber-300 p-2.5 rounded-xl transition-colors border border-slate-700 text-xs flex items-center space-x-1"
                title="Central Admin & Configuration Panel"
              >
                <Lock className="w-3.5 h-3.5" />
                <span className="font-semibold text-[11px]">Admin Panel</span>
              </button>
            </div>
          </div>

          {/* Quick Nav Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400">Quick Navigation</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About {siteConfig.doctorName}</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Speech Therapy Services</a></li>
              <li><a href="#conditions" className="hover:text-white transition-colors">Conditions We Treat</a></li>
              <li><a href="#fees" className="hover:text-white transition-colors">Fees & Pricing</a></li>
              <li><a href="#faqs" className="hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Clinic</a></li>
            </ul>
          </div>

          {/* Clinic Contact Info (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400">Clinic Details</h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Address:</strong> {siteConfig.address}, {siteConfig.city}, {siteConfig.province}, {siteConfig.country}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <span><strong>Phone:</strong> {siteConfig.phone}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>WhatsApp:</strong> {siteConfig.whatsapp}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span><strong>Email:</strong> {siteConfig.email}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span><strong>Hours:</strong> {siteConfig.openingHoursNotice}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Medical Disclaimers Box */}
        <div className="py-8 space-y-3 text-xs text-slate-400 border-b border-slate-900">
          <p className="leading-relaxed">
            <strong className="text-slate-300">Medical Disclaimer:</strong> {siteConfig.disclaimerText}
          </p>
          <p className="leading-relaxed text-rose-300 font-medium">
            <strong className="text-rose-400">Emergency Notice:</strong> {siteConfig.emergencyNotice}
          </p>
        </div>

        {/* Copyright & Legal Links Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} {siteConfig.clinicName}. All Rights Reserved.
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowPrivacyModal(true)}
              className="hover:text-slate-300 underline"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setShowTermsModal(true)}
              className="hover:text-slate-300 underline"
            >
              Terms & Conditions
            </button>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="text-amber-400 hover:text-amber-300 font-medium flex items-center space-x-1"
            >
              <Lock className="w-3 h-3 inline" />
              <span>Admin</span>
            </button>
          </div>
        </div>

      </div>

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs text-left">
          <div className="bg-slate-900 border border-slate-800 text-slate-200 p-6 rounded-3xl max-w-lg w-full space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white">Privacy Policy</h3>
              <button onClick={() => setShowPrivacyModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs text-slate-300 space-y-2 max-h-80 overflow-y-auto leading-relaxed">
              <p>At <strong>{siteConfig.clinicName}</strong>, patient confidentiality is paramount.</p>
              <p>• Appointment booking details (Name, Age, Contact) are stored securely and processed solely for clinical appointment scheduling.</p>
              <p>• No confidential patient health records or identifying photos are shared publicly on this website.</p>
              <p>• Contact information is never sold or distributed to third parties.</p>
            </div>
          </div>
        </div>
      )}

      {/* Terms & Conditions Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs text-left">
          <div className="bg-slate-900 border border-slate-800 text-slate-200 p-6 rounded-3xl max-w-lg w-full space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white">Terms & Conditions</h3>
              <button onClick={() => setShowTermsModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs text-slate-300 space-y-2 max-h-80 overflow-y-auto leading-relaxed">
              <p>1. Website content is for informational and educational purposes only.</p>
              <p>2. Submitting an appointment request does not guarantee immediate session confirmation until verified by clinic staff via phone or WhatsApp.</p>
              <p>3. Fees for therapy sessions are settled directly with the clinic team in accordance with clinical assessment needs.</p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
