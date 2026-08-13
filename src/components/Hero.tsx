import React from 'react';
import { useConfig } from '../context/ConfigContext';
import { CalendarCheck2, MessageCircle, Shield, Award, CheckCircle2, MapPin, Sparkles, PhoneCall, Clock } from 'lucide-react';
import { generateWhatsAppDirectChatUrl } from '../utils/whatsapp';

export const Hero: React.FC = () => {
  const { siteConfig, openBookingModalWithService } = useConfig();

  const whatsappUrl = generateWhatsAppDirectChatUrl(
    siteConfig.whatsapp,
    siteConfig.doctorName
  );

  return (
    <section id="home" className="relative bg-white pt-8 pb-16 lg:pt-12 lg:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Headline, Description, Trust badges & Actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider border border-blue-100">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
              <span>{siteConfig.country} / {siteConfig.province} {siteConfig.city}</span>
            </div>

            {/* Main Hero Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-slate-900 tracking-tight">
              Professional <span className="text-blue-700">Speech</span> & Language Therapy
            </h1>

            {/* Doctor Subtitle & Description */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              Helping children and adults communicate with confidence through evidence-based therapeutic practices and personalized care plans by <strong className="font-semibold text-slate-900">{siteConfig.doctorName}</strong> ({siteConfig.qualifications}).
            </p>

            {/* Key Value Props / Quick Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm text-slate-700 font-medium">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Pediatric & Adult Communication Therapy</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>In-Person ({siteConfig.city}) & Online Options</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Urdu & English Consultations</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Institutional Registration: {siteConfig.registration}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href={`tel:${siteConfig.phone}`}
                className="px-6 py-3.5 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-slate-800 transition-all text-sm shadow-md"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{siteConfig.phone}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-teal-500 text-white rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-teal-600 transition-all text-sm shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                onClick={() => openBookingModalWithService()}
                className="px-6 py-3.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold flex items-center justify-center space-x-2 shadow-lg shadow-blue-200 transition-all text-sm"
              >
                <CalendarCheck2 className="w-4 h-4 text-blue-100" />
                <span>Book Appointment</span>
              </button>
            </div>

            {/* Trust Indicator Cards Row */}
            <div className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-4 sm:gap-8">
              {siteConfig.trustStats.map((stat) => (
                <div key={stat.id} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-500 font-medium">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Professional Polish Doctor Profile & Schedule Panel */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Doctor Profile Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-blue-100 bg-blue-50 flex items-center justify-center text-blue-700 font-bold text-xl">
                  {siteConfig.doctorPhoto ? (
                    <img
                      src={siteConfig.doctorPhoto}
                      alt={siteConfig.doctorName}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span>SM</span>
                  )}
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-lg text-slate-800">{siteConfig.doctorName}</h3>
                  <p className="text-xs font-semibold text-blue-600">{siteConfig.qualifications} | Specialist</p>
                  <p className="text-[11px] text-slate-400 font-medium">{siteConfig.experienceYears} Years Clinical Experience</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic border-l-4 border-amber-400 pl-4 text-left">
                "Communication is the key to connecting with the world. I am dedicated to helping every patient find their voice."
              </p>
            </div>

            {/* Clinic Schedule Dark Card */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl text-left space-y-4">
              <h3 className="font-bold flex items-center justify-between text-base">
                <span className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-teal-400" />
                  <span>Clinic Schedule</span>
                </span>
                <span className="px-2 py-0.5 bg-green-500 text-white text-[10px] font-semibold rounded uppercase tracking-wider">
                  Open Now
                </span>
              </h3>

              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between items-center py-1.5 border-b border-white/10">
                  <span className="text-slate-400">Mon — Sat</span>
                  <span className="font-mono text-teal-300 font-semibold">{siteConfig.openingHoursNotice}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-slate-400">Sunday</span>
                  <span className="text-rose-400 font-semibold">Closed / Emergency On-Call</span>
                </div>
              </div>
            </div>

            {/* Quick Speciality Cards Grid */}
            <div className="grid grid-cols-2 gap-3 text-left">
              <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex items-center space-x-3">
                <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs">
                  P
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Pediatric</span>
                  <span className="text-[10px] text-slate-500 block">Speech Delay</span>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex items-center space-x-3">
                <div className="w-9 h-9 bg-teal-50 text-teal-600 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs">
                  A
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Adult Therapy</span>
                  <span className="text-[10px] text-slate-500 block">Aphasia & Rehab</span>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex items-center space-x-3">
                <div className="w-9 h-9 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs">
                  V
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Voice Training</span>
                  <span className="text-[10px] text-slate-500 block">Vocal Health</span>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex items-center space-x-3">
                <div className="w-9 h-9 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs">
                  F
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Fluency Care</span>
                  <span className="text-[10px] text-slate-500 block">Stuttering</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

