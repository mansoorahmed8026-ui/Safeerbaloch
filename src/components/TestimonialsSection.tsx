import React from 'react';
import { useConfig } from '../context/ConfigContext';
import { Star, Quote, ShieldCheck, HeartHandshake } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { siteConfig } = useConfig();

  return (
    <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Patient & Family Experiences
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Therapy Feedback & Reviews
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Real feedback from parents, adults, and families supported at Dr SAFEER MENGAL clinic in Mansehra.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {siteConfig.testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  {/* Star Rating */}
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-4 h-4 ${
                          idx < t.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-slate-200" />
                </div>

                <p className="text-sm text-slate-700 leading-relaxed italic">
                  "{t.review}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900 block">{t.displayName}</span>
                  <span className="text-slate-500">{t.relation}</span>
                </div>
                <span className="text-slate-400 text-[11px]">{t.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Privacy & Outcomes Disclaimer */}
        <div className="mt-10 text-center text-xs text-slate-500 max-w-2xl mx-auto space-y-1">
          <p className="flex items-center justify-center space-x-1 text-slate-600 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
            <span>Privacy Note: Patient identities are protected in compliance with clinical privacy practices.</span>
          </p>
          <p className="italic">
            "Testimonials represent individual experiences and do not guarantee specific medical or developmental outcomes."
          </p>
        </div>

      </div>
    </section>
  );
};
