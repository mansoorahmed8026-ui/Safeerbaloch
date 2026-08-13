import React, { useState } from 'react';
import { useConfig } from '../context/ConfigContext';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Menu,
  X,
  ShieldCheck,
  CalendarCheck2,
  Lock,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { generateWhatsAppDirectChatUrl } from '../utils/whatsapp';

export const Navbar: React.FC = () => {
  const { siteConfig, setIsAdminOpen, openBookingModalWithService } = useConfig();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Doctor', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Conditions', href: '#conditions' },
    { label: 'Fees', href: '#fees' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const whatsappChatUrl = generateWhatsAppDirectChatUrl(
    siteConfig.whatsapp,
    siteConfig.doctorName
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md shadow-xs transition-all border-b border-slate-100">
      {/* Top Announcement / Clinic Details Bar */}
      <div className="hidden lg:block bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5 hover:text-white transition-colors">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{siteConfig.address}, {siteConfig.city} ({siteConfig.province})</span>
            </span>
            <span className="flex items-center space-x-1.5 hover:text-white transition-colors">
              <Clock className="w-3.5 h-3.5 text-teal-400" />
              <span>Timings: {siteConfig.openingHoursNotice} (Mon - Sat)</span>
            </span>
          </div>
          <div className="flex items-center space-x-5">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center space-x-1 hover:text-teal-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{siteConfig.phone}</span>
            </a>
            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-400/20" />
              <span>WhatsApp: {siteConfig.whatsapp}</span>
            </a>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="flex items-center space-x-1 bg-slate-800 hover:bg-slate-700 text-amber-300 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors border border-amber-400/30"
              title="Central Configuration / Admin Panel"
            >
              <Lock className="w-3 h-3 text-amber-400" />
              <span>Admin & Config Panel</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center space-x-3 group text-left"
        >
          <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-blue-700 to-teal-500 flex items-center justify-center text-white shadow-md overflow-hidden border border-blue-400/30 group-hover:scale-105 transition-transform">
            {siteConfig.clinicLogo ? (
              <img
                src={siteConfig.clinicLogo}
                alt={`${siteConfig.clinicName} Logo`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <ShieldCheck className="w-6 h-6 text-white" />
            )}
          </div>
          <div>
            <span className="block text-base sm:text-lg font-bold text-slate-900 leading-tight group-hover:text-blue-700 transition-colors tracking-tight">
              {siteConfig.clinicName}
            </span>
            <span className="block text-xs text-teal-600 font-semibold tracking-wider uppercase">
              {siteConfig.doctorName} • {siteConfig.city}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-6 text-sm font-medium text-slate-600">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="px-2.5 py-1.5 rounded-lg hover:text-blue-700 hover:bg-blue-50 transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden sm:flex items-center space-x-3">
          <button
            onClick={() => setIsAdminOpen(true)}
            className="md:hidden p-2 text-slate-600 hover:text-amber-600 rounded-lg hover:bg-slate-100 transition-colors"
            title="Admin Settings"
          >
            <Lock className="w-5 h-5" />
          </button>
          <button
            onClick={() => openBookingModalWithService()}
            className="inline-flex items-center space-x-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-lg shadow-blue-200 active:scale-95 transition-all border border-blue-600/30"
          >
            <CalendarCheck2 className="w-4 h-4 text-blue-100" />
            <span>Book Appointment</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center space-x-2 sm:hidden">
          <button
            onClick={() => setIsAdminOpen(true)}
            className="p-2 text-slate-600 hover:text-amber-600 rounded-lg hover:bg-slate-100"
            title="Admin Panel"
          >
            <Lock className="w-5 h-5 text-amber-600" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-lg animate-in slide-in-from-top duration-200">
          <div className="py-2 border-b border-slate-100 text-xs text-slate-500 flex justify-between items-center">
            <span className="flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-teal-600" />
              <span>{siteConfig.city}, {siteConfig.province}</span>
            </span>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsAdminOpen(true);
              }}
              className="text-amber-700 font-semibold underline flex items-center space-x-1"
            >
              <Lock className="w-3 h-3 inline" />
              <span>Admin Config</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-800 font-medium hover:bg-teal-50 hover:text-teal-800"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </div>

          <div className="pt-2 grid grid-cols-1 gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openBookingModalWithService();
              }}
              className="w-full flex items-center justify-center space-x-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl shadow-md text-sm"
            >
              <CalendarCheck2 className="w-4 h-4 text-blue-100" />
              <span>Book Appointment Now</span>
            </button>
            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold py-2.5 rounded-xl text-sm"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
