import React from 'react';
import { useConfig } from '../context/ConfigContext';
import { MessageCircle, CalendarCheck2, Phone } from 'lucide-react';
import { generateWhatsAppDirectChatUrl } from '../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const { siteConfig, openBookingModalWithService } = useConfig();

  const whatsappUrl = generateWhatsAppDirectChatUrl(
    siteConfig.whatsapp,
    siteConfig.doctorName,
    `Hello Dr. Safeer Mengal, I would like to inquire about a speech therapy session.`
  );

  return (
    <>
      {/* Floating WhatsApp Action Button */}
      <div className="fixed bottom-20 sm:bottom-6 right-5 z-40 flex items-center space-x-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-teal-500 hover:bg-teal-600 text-white p-3.5 sm:p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all group border-2 border-teal-300"
          title="Chat on WhatsApp with Dr Safeer Mengal"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-white/20 group-hover:rotate-12 transition-transform" />
          <span className="hidden md:inline font-bold text-xs ml-2 pr-1">
            WhatsApp Doctor
          </span>
        </a>
      </div>

      {/* Sticky Mobile Bottom Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-slate-900/95 backdrop-blur-md text-white p-2.5 border-t border-slate-800 flex items-center justify-between gap-2 shadow-xl">
        <a
          href={`tel:${siteConfig.phone}`}
          className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2 px-3 rounded-xl text-xs flex items-center justify-center space-x-1"
        >
          <Phone className="w-3.5 h-3.5 text-blue-300" />
          <span>Call</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-3 rounded-xl text-xs flex items-center justify-center space-x-1"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={() => openBookingModalWithService()}
          className="flex-1 bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center space-x-1 shadow-xs"
        >
          <CalendarCheck2 className="w-3.5 h-3.5 text-blue-100" />
          <span>Book Visit</span>
        </button>
      </div>
    </>
  );
};
