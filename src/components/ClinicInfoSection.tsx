import React from 'react';
import { useConfig } from '../context/ConfigContext';
import { MapPin, Phone, MessageCircle, Mail, Clock, Calendar, Navigation, ShieldCheck, CheckCircle2, AlertTriangle } from 'lucide-react';
import { generateWhatsAppDirectChatUrl } from '../utils/whatsapp';

export const ClinicInfoSection: React.FC = () => {
  const { siteConfig, openBookingModalWithService } = useConfig();

  const whatsappUrl = generateWhatsAppDirectChatUrl(
    siteConfig.whatsapp,
    siteConfig.doctorName
  );

  return (
    <section id="clinic-info" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Location & Timings
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Visit Our Mansehra Clinic
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Find address, daily consultation hours, contact options, and map directions for Dr SAFEER MENGAL clinic in KPK, Pakistan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          
          {/* Left Column: Contact & Address Card */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-slate-900">{siteConfig.clinicName}</h3>
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">{siteConfig.doctorName} ({siteConfig.professionalTitle})</p>
              </div>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start space-x-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700 shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase">Clinic Address</span>
                    <span className="font-semibold text-slate-900">{siteConfig.address}</span>
                    <span className="block text-slate-500 text-xs mt-0.5">{siteConfig.city}, {siteConfig.province}, {siteConfig.country}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700 shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase">Phone Contact</span>
                    <a href={`tel:${siteConfig.phone}`} className="font-semibold text-slate-900 hover:text-blue-700 transition-colors">
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2.5 rounded-xl bg-teal-50 text-teal-700 shrink-0 mt-0.5">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase">WhatsApp Official</span>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-700 hover:underline">
                      {siteConfig.whatsapp}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700 shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase">Email Address</span>
                    <a href={`mailto:${siteConfig.email}`} className="font-semibold text-slate-900 hover:text-blue-700 transition-colors">
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Get Directions Button */}
              <div className="pt-2">
                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-5 rounded-xl text-sm transition-all shadow-md shadow-blue-200"
                >
                  <Navigation className="w-4 h-4 text-amber-300" />
                  <span>Get Directions on Google Maps</span>
                </a>
              </div>

            </div>

            {/* Emergency Guidance Box */}
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-xs text-rose-900 space-y-1">
              <span className="font-bold flex items-center space-x-1.5 text-rose-800">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Urgent Emergency Guidance</span>
              </span>
              <p>{siteConfig.emergencyNotice}</p>
            </div>

          </div>

          {/* Right Column: Weekly Timings Schedule & Map Frame */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Timings Table Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-teal-700" />
                  <span>Consultation Schedule</span>
                </h3>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">
                  Standard: {siteConfig.openingHoursNotice}
                </span>
              </div>

              <div className="divide-y divide-slate-100 text-xs sm:text-sm">
                {siteConfig.schedule.map((slot) => (
                  <div key={slot.day} className="py-2.5 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">{slot.day}</span>
                    <div className="flex items-center space-x-3">
                      <span className="text-slate-600 font-medium">{slot.timeSlot}</span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-md uppercase ${
                          slot.status === 'open'
                            ? 'bg-emerald-100 text-emerald-800'
                            : slot.status === 'holiday'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {slot.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Map Container */}
            <div className="bg-slate-100 rounded-3xl border border-slate-200 overflow-hidden h-64 relative shadow-2xs">
              <iframe
                title="Dr Safeer Mengal Clinic Location Mansehra"
                src="https://maps.google.com/maps?q=Mansehra,KPK,Pakistan&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
              />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-800 shadow-xs border border-slate-200">
                📍 Mansehra, KPK, Pakistan
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
