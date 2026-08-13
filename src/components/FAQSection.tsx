import React, { useState } from 'react';
import { useConfig } from '../context/ConfigContext';
import { ChevronDown, ChevronUp, HelpCircle, Search, MessageCircle } from 'lucide-react';
import { generateWhatsAppDirectChatUrl } from '../utils/whatsapp';

export const FAQSection: React.FC = () => {
  const { siteConfig } = useConfig();
  const [openFaqId, setOpenFaqId] = useState<string | null>(siteConfig.faqs[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFaq = (id: string) => {
    setOpenFaqId(prev => (prev === id ? null : id));
  };

  const filteredFaqs = siteConfig.faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const whatsappUrl = generateWhatsAppDirectChatUrl(
    siteConfig.whatsapp,
    siteConfig.doctorName,
    "Hello Dr. Safeer, I have a question regarding speech therapy sessions."
  );

  return (
    <section id="faqs" className="py-16 lg:py-24 bg-white border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Clear Answers
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Have questions about speech therapy sessions, pediatric assessments, or consultation fees in Mansehra?
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mb-8">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search FAQs (e.g. fees, age, duration)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
          />
        </div>

        {/* Accordion List */}
        <div className="space-y-3 text-left">
          {filteredFaqs.length === 0 ? (
            <p className="text-center text-sm text-slate-500 py-8">
              No matching questions found.
            </p>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all ${
                    isOpen ? 'border-blue-600 bg-blue-50/30 shadow-2xs' : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="text-base font-bold text-slate-900 pr-4">
                      {faq.question}
                    </span>
                    <div className="p-1.5 rounded-full bg-slate-100 text-slate-600 shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4 text-blue-700" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 border-t border-slate-200/50 text-sm text-slate-600 leading-relaxed animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-3 max-w-xl mx-auto">
          <p className="text-sm font-semibold text-slate-800">
            Still have questions about speech development or clinic visits?
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-xs"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Ask Dr. Safeer Directly on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
