import React, { useState } from 'react';
import { useConfig } from '../context/ConfigContext';
import { ConditionItem } from '../types';
import { AlertCircle, CheckCircle2, ChevronDown, ChevronUp, CalendarCheck2, HelpCircle, ShieldAlert, Sparkles } from 'lucide-react';

export const ConditionsSection: React.FC = () => {
  const { siteConfig, openBookingModalWithService } = useConfig();
  const [expandedId, setExpandedId] = useState<string | null>(siteConfig.conditions[0]?.id || null);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section id="conditions" className="py-16 lg:py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Educational Communication Guide
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Conditions We Assess & Support
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Understanding communication signs in children and adults. Learn when to seek professional speech-language assessment in Mansehra.
          </p>
        </div>

        {/* Disclaimer Banner */}
        <div className="mb-10 bg-amber-50/80 border border-amber-200/90 rounded-2xl p-4 sm:p-5 flex items-start space-x-3 text-left max-w-4xl mx-auto shadow-2xs">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
            <strong className="font-semibold">Medical Disclaimer:</strong> {siteConfig.disclaimerText}
          </p>
        </div>

        {/* Conditions Accordion Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {siteConfig.conditions.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isExpanded
                    ? 'border-blue-600 bg-blue-50/20 shadow-md ring-1 ring-blue-600/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 shadow-2xs'
                }`}
              >
                {/* Header Toggle */}
                <button
                  onClick={() => toggleExpand(item.id)}
                  className="w-full p-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <div className="space-y-1 pr-4">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-blue-700 shrink-0" />
                      <span>{item.title}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-1">
                      {item.simpleExplanation}
                    </p>
                  </div>
                  <div className="p-1.5 rounded-full bg-slate-100 text-slate-600 shrink-0">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="px-5 pb-6 pt-2 border-t border-slate-200/60 space-y-4 animate-in fade-in duration-200">
                    
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Common Signs & Characteristics:
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                        {item.commonSigns.map((sign, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                            <span>{sign}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white p-3.5 rounded-xl border border-blue-100 space-y-1">
                      <span className="text-xs font-bold text-blue-900 block">
                        When to consider professional assessment:
                      </span>
                      <p className="text-xs sm:text-sm text-slate-600">
                        {item.whenToConsider}
                      </p>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => openBookingModalWithService(`${item.title} Evaluation`)}
                        className="inline-flex items-center space-x-2 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shadow-blue-200"
                      >
                        <CalendarCheck2 className="w-3.5 h-3.5 text-blue-100" />
                        <span>Book Assessment for {item.title}</span>
                      </button>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
