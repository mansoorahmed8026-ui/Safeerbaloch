import React from 'react';
import { useConfig } from '../context/ConfigContext';
import { MessageCircle, Check, HelpCircle, ShieldCheck, CreditCard, ExternalLink, CalendarCheck2 } from 'lucide-react';
import { generateWhatsAppDirectChatUrl } from '../utils/whatsapp';

export const FeesSection: React.FC = () => {
  const { siteConfig, openBookingModalWithService } = useConfig();

  const whatsappUrl = generateWhatsAppDirectChatUrl(
    siteConfig.paymentSettings.whatsappNumber || siteConfig.whatsapp,
    siteConfig.doctorName,
    "Hello Dr. Safeer, I would like to inquire about the session fees and payment details."
  );

  return (
    <section id="fees" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Transparent Clinical Pricing
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Consultation & Therapy Fees
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Fair and transparent fee structure for speech pathology consultations in Mansehra. Contact our team directly on WhatsApp for customized therapy plans.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {siteConfig.fees.map((fee) => (
            <div
              key={fee.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all space-y-4 hover:border-blue-300"
            >
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-900">{fee.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed min-h-[40px]">
                  {fee.description}
                </p>
                <div className="pt-3 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-400 block uppercase">Fee Structure</span>
                  <span className="text-base font-extrabold text-blue-700 block mt-1">
                    {fee.priceText}
                  </span>
                </div>
                {fee.notes && (
                  <p className="text-[11px] text-slate-500 italic">
                    *{fee.notes}
                  </p>
                )}
              </div>

              <button
                onClick={() => openBookingModalWithService(fee.title)}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-2.5 px-3 rounded-xl transition-all shadow-xs flex items-center justify-center space-x-1"
              >
                <CalendarCheck2 className="w-3.5 h-3.5 text-blue-100" />
                <span>Book This Session</span>
              </button>
            </div>
          ))}
        </div>

        {/* Clinical Note Banner */}
        <div className="mt-8 text-center text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto bg-white p-3.5 rounded-xl border border-slate-200">
          <p>
            * <strong>Notice:</strong> Fees may vary depending on clinical assessment depth, session frequency, and individual patient requirements. Typical standard session starting fee: <strong>Rs. 1500</strong>.
          </p>
        </div>

        {/* Payment Methods / Contact Team Section */}
        <div className="mt-12 bg-slate-900 text-white rounded-2xl p-6 sm:p-10 shadow-xl text-left relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center space-x-2 bg-blue-900/80 text-blue-200 text-xs font-semibold px-3 py-1 rounded-full border border-blue-700/50">
                <CreditCard className="w-3.5 h-3.5" />
                <span>Payment & Fee Arrangements</span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-white">
                How to Pay or Arrange Consultation Fees
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
                {siteConfig.paymentSettings.instructions}
              </p>
              <div className="pt-2 text-xs text-amber-300 font-medium">
                Team WhatsApp Support: {siteConfig.paymentSettings.whatsappNumber}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold text-sm py-3 px-5 rounded-xl text-center shadow-md flex items-center justify-center space-x-2 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>Deal on WhatsApp</span>
              </a>
              <button
                onClick={() => openBookingModalWithService('Fee Inquiry')}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm py-3 px-5 rounded-xl text-center shadow-md transition-all"
              >
                Submit Fee Inquiry
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
