import React, { useState } from 'react';
import { useConfig } from '../context/ConfigContext';
import { Phone, MessageCircle, Mail, MapPin, Clock, Send, Navigation, CalendarCheck2, CheckCircle2 } from 'lucide-react';
import { generateWhatsAppDirectChatUrl } from '../utils/whatsapp';

export const ContactSection: React.FC = () => {
  const { siteConfig, openBookingModalWithService } = useConfig();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: siteConfig.city || 'Mansehra',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = generateWhatsAppDirectChatUrl(
    siteConfig.whatsapp,
    siteConfig.doctorName
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Get in Touch
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Contact Dr. Safeer Mengal Clinic
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Reach out via call, WhatsApp, email, or send a quick inquiry message. We are here to support your speech journey in Mansehra.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
          
          {/* Left Column: Quick Contact Info & Action Buttons */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-slate-900">{siteConfig.clinicName}</h3>
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">{siteConfig.doctorName} • {siteConfig.professionalTitle}</p>
              </div>

              {/* Quick Action Buttons Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-colors shadow-xs"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-teal-500 hover:bg-teal-600 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-colors shadow-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>

                <button
                  onClick={() => openBookingModalWithService()}
                  className="flex items-center justify-center space-x-2 bg-blue-700 hover:bg-blue-800 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-colors shadow-xs"
                >
                  <CalendarCheck2 className="w-3.5 h-3.5 text-blue-100" />
                  <span>Book Visit</span>
                </button>

                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold py-2.5 px-3 rounded-xl text-xs transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-blue-700" />
                  <span>Directions</span>
                </a>
              </div>

              {/* Contact Details List */}
              <div className="space-y-3 pt-2 text-xs sm:text-sm text-slate-700 border-t border-slate-200">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-teal-700 shrink-0" />
                  <span><strong>Address:</strong> {siteConfig.address}, {siteConfig.city} ({siteConfig.province})</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-teal-700 shrink-0" />
                  <span><strong>Email:</strong> {siteConfig.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-teal-700 shrink-0" />
                  <span><strong>Hours:</strong> {siteConfig.openingHoursNotice}</span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xs">
              
              <h3 className="text-xl font-bold text-slate-900 mb-1">Send a Message</h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-6">
                Fill out the form below for general inquiries or clinic information.
              </p>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center space-y-3 animate-in fade-in duration-300">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-bold text-emerald-950">Message Sent Successfully!</h4>
                  <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto">
                    Thank you, <strong>{formData.name}</strong>. Dr. Safeer Mengal's clinic team will get back to you shortly via phone/WhatsApp at <strong>{formData.phone}</strong>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', city: siteConfig.city || 'Mansehra', message: '' });
                    }}
                    className="mt-4 text-xs font-bold text-teal-800 underline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Muhammad Ali"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Phone / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        placeholder="03313296955"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Email Address (Optional)</label>
                      <input
                        type="email"
                        placeholder="safeermengal0019@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">City</label>
                      <input
                        type="text"
                        placeholder="Mansehra"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Message or Query *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Specify your inquiry or speech concerns..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md shadow-blue-200 flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4 text-blue-100" />
                    <span>Submit Message</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
