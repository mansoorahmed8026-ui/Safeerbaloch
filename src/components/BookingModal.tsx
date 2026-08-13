import React, { useState, useEffect } from 'react';
import { useConfig } from '../context/ConfigContext';
import { Appointment } from '../types';
import { generateWhatsAppBookingUrl } from '../utils/whatsapp';
import { X, CalendarCheck2, MessageCircle, CheckCircle2, ShieldCheck, Copy, Check } from 'lucide-react';

export const BookingModal: React.FC = () => {
  const {
    siteConfig,
    isBookingModalOpen,
    setIsBookingModalOpen,
    selectedServiceForBooking,
    setSelectedServiceForBooking,
    addAppointment
  } = useConfig();

  const [form, setForm] = useState({
    patientName: '',
    parentGuardianName: '',
    age: '',
    phone: siteConfig.phone || '',
    whatsapp: siteConfig.whatsapp || '',
    email: '',
    city: siteConfig.city || 'Mansehra',
    preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    preferredTime: '05:00 PM',
    patientType: 'New Patient' as 'New Patient' | 'Existing Patient',
    consultationType: 'In-Person' as 'In-Person' | 'Online Consultation',
    serviceRequired: selectedServiceForBooking || siteConfig.services[0]?.name || 'Speech & Language Assessment',
    preferredLanguage: 'Urdu',
    additionalMessage: ''
  });

  const [createdAppointment, setCreatedAppointment] = useState<Appointment | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedServiceForBooking) {
      setForm(prev => ({ ...prev, serviceRequired: selectedServiceForBooking }));
    }
  }, [selectedServiceForBooking]);

  if (!isBookingModalOpen) return null;

  const handleClose = () => {
    setIsBookingModalOpen(false);
    setSelectedServiceForBooking(null);
    setCreatedAppointment(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.patientName || !form.phone || !form.age) return;

    const newApp = await addAppointment({
      patientName: form.patientName,
      parentGuardianName: form.parentGuardianName || undefined,
      age: form.age,
      phone: form.phone,
      whatsapp: form.whatsapp || form.phone,
      email: form.email || undefined,
      city: form.city,
      preferredDate: form.preferredDate,
      preferredTime: form.preferredTime,
      patientType: form.patientType,
      consultationType: form.consultationType,
      serviceRequired: form.serviceRequired,
      preferredLanguage: form.preferredLanguage,
      additionalMessage: form.additionalMessage || undefined
    });

    setCreatedAppointment(newApp);
  };

  const whatsappBookingUrl = createdAppointment
    ? generateWhatsAppBookingUrl(siteConfig.whatsapp, siteConfig.doctorName, createdAppointment)
    : '';

  const copyAppointmentSummary = () => {
    if (!createdAppointment) return;
    const text = `Appointment Reference: ${createdAppointment.id}
Patient Name: ${createdAppointment.patientName}
Age: ${createdAppointment.age}
Service: ${createdAppointment.serviceRequired}
Consultation Type: ${createdAppointment.consultationType}
Date & Time: ${createdAppointment.preferredDate} at ${createdAppointment.preferredTime}
City: ${createdAppointment.city}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full my-auto overflow-hidden shadow-2xl border border-slate-200 text-left relative my-8">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 sm:p-6 flex items-center justify-between border-b border-slate-800">
          <div className="space-y-0.5">
            <h3 className="text-xl font-bold flex items-center space-x-2">
              <CalendarCheck2 className="w-5 h-5 text-amber-400" />
              <span>Book Appointment</span>
            </h3>
            <p className="text-xs text-slate-300">
              {siteConfig.clinicName} • {siteConfig.doctorName} ({siteConfig.city})
            </p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 max-h-[80vh] overflow-y-auto">
          
          {createdAppointment ? (
            /* Confirmation View */
            <div className="space-y-6 animate-in zoom-in-95 duration-200">
              <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-xl font-bold text-emerald-950">
                  Appointment Request Submitted!
                </h4>
                <div className="inline-block bg-white px-4 py-1.5 rounded-full border border-emerald-300 text-xs font-mono font-bold text-emerald-800 shadow-2xs">
                  Reference No: {createdAppointment.id}
                </div>
                <p className="text-xs sm:text-sm text-emerald-900 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{createdAppointment.patientName}</strong>. Your request has been recorded for <strong>{createdAppointment.preferredDate}</strong> at <strong>{createdAppointment.preferredTime}</strong>.
                </p>
              </div>

              {/* Summary Details Box */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-2">
                <div className="flex justify-between font-medium">
                  <span className="text-slate-500">Service:</span>
                  <span className="font-bold text-slate-900">{createdAppointment.serviceRequired}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-slate-500">Consultation Type:</span>
                  <span className="font-bold text-slate-900">{createdAppointment.consultationType}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-slate-500">City / Location:</span>
                  <span className="font-bold text-slate-900">{createdAppointment.city}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-slate-500">Contact Number:</span>
                  <span className="font-bold text-slate-900">{createdAppointment.phone}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <a
                  href={whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm py-3 px-4 rounded-xl flex items-center justify-center space-x-2 shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-white/20" />
                  <span>Send Confirmation via WhatsApp</span>
                </a>

                <div className="flex gap-2">
                  <button
                    onClick={copyAppointmentSummary}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center space-x-1.5 transition-colors border border-slate-200"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied Details!' : 'Copy Summary'}</span>
                  </button>
                  <button
                    onClick={handleClose}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2.5 px-3 rounded-xl transition-colors"
                  >
                    Done & Close
                  </button>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 text-center">
                * Note: Your details remain confidential and are handled directly by Dr Safeer Mengal Clinic team.
              </p>
            </div>
          ) : (
            /* Booking Form View */
            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Patient Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Abdullah Khan"
                    value={form.patientName}
                    onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Parent/Guardian Name (If minor)</label>
                  <input
                    type="text"
                    placeholder="e.g. Tariq Khan"
                    value={form.parentGuardianName}
                    onChange={(e) => setForm({ ...form, parentGuardianName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Age *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 4 years / 25 years"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="03313296955"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">WhatsApp Number</label>
                  <input
                    type="tel"
                    placeholder="+92 3313296955"
                    value={form.whatsapp}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="safeermengal0019@gmail.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="Mansehra"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Service Required *</label>
                  <select
                    value={form.serviceRequired}
                    onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                  >
                    {siteConfig.services.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} ({s.category})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Consultation Mode *</label>
                  <select
                    value={form.consultationType}
                    onChange={(e) => setForm({ ...form, consultationType: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                  >
                    <option value="In-Person">In-Person ({siteConfig.city} Clinic)</option>
                    <option value="Online Consultation">Online Video Consultation</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Preferred Date *</label>
                  <input
                    type="date"
                    required
                    value={form.preferredDate}
                    onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Preferred Time *</label>
                  <select
                    value={form.preferredTime}
                    onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                  >
                    <option value="04:00 PM">04:00 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                    <option value="06:00 PM">06:00 PM</option>
                    <option value="07:00 PM">07:00 PM</option>
                    <option value="08:00 PM">08:00 PM</option>
                    <option value="09:00 PM">09:00 PM</option>
                    <option value="10:00 PM">10:00 PM</option>
                    <option value="11:00 PM">11:00 PM</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Patient Status *</label>
                  <select
                    value={form.patientType}
                    onChange={(e) => setForm({ ...form, patientType: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                  >
                    <option value="New Patient">New Patient</option>
                    <option value="Existing Patient">Existing Patient</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Additional Details or Speech Concerns</label>
                <textarea
                  rows={2}
                  placeholder="Describe speech challenges or specific questions..."
                  value={form.additionalMessage}
                  onChange={(e) => setForm({ ...form, additionalMessage: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-md shadow-blue-200"
                >
                  <CalendarCheck2 className="w-4 h-4 text-blue-100" />
                  <span>Submit Appointment Request</span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
