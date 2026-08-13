import React, { useState } from 'react';
import { useConfig } from '../context/ConfigContext';
import { ServiceItem } from '../types';
import { Clock, UserCheck, Tag, CalendarCheck2, ChevronRight, Search, X, MessageCircle, Sparkles } from 'lucide-react';
import { generateWhatsAppDirectChatUrl } from '../utils/whatsapp';

export const ServicesSection: React.FC = () => {
  const { siteConfig, openBookingModalWithService } = useConfig();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const categories = ['All', ...Array.from(new Set(siteConfig.services.map(s => s.category)))];

  const filteredServices = siteConfig.services.filter(service => {
    if (!service.isActive) return false;
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Clinical Care & Treatments
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Speech & Language Services
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Comprehensive diagnostic evaluations and therapeutic sessions tailored for pediatric development, fluency enhancement, and adult communication recovery in Mansehra.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Categories Pill List */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search therapy services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white pl-9 pr-3 py-2 rounded-xl text-xs sm:text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
            />
          </div>

        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl text-center border border-slate-200 text-slate-500 max-w-md mx-auto">
            <p className="text-sm font-medium">No services match your search criteria.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-3 text-xs text-blue-700 font-bold underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col overflow-hidden group hover:border-blue-300"
              >
                {/* Image Header */}
                <div className="relative h-48 bg-slate-100 overflow-hidden shrink-0">
                  <img
                    src={service.imageUrl}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded-md">
                    {service.category}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between text-left space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  {/* Metadata Chips */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-500 font-medium">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center space-x-1">
                        <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                        <span>{service.suitableAgeGroup}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-amber-500" />
                        <span>{service.sessionDuration}</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-slate-400">Consultation Fee:</span>
                      <span className="font-bold text-blue-700 text-xs sm:text-sm">
                        {service.price}
                      </span>
                    </div>
                  </div>

                  {/* Action Row */}
                  <div className="pt-2 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setActiveModalService(service)}
                      className="w-full text-xs font-semibold py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl transition-colors"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => openBookingModalWithService(service.name)}
                      className="w-full text-xs font-bold py-2 px-3 bg-blue-700 hover:bg-blue-800 text-white rounded-xl transition-colors flex items-center justify-center space-x-1 shadow-xs"
                    >
                      <CalendarCheck2 className="w-3.5 h-3.5 text-blue-100" />
                      <span>Book Now</span>
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Detailed Service Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200 text-left">
            <div className="relative h-52 bg-slate-100">
              <img
                src={activeModalService.imageUrl}
                alt={activeModalService.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setActiveModalService(null)}
                className="absolute top-3 right-3 bg-slate-900/70 hover:bg-slate-900 text-white p-2 rounded-full backdrop-blur-xs transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 left-3 bg-blue-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
                {activeModalService.category}
              </div>
            </div>

            <div className="p-6 space-y-4">
              <h3 className="text-xl font-bold text-slate-900">{activeModalService.name}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeModalService.detailedDescription}
              </p>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2 text-xs text-slate-700">
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-500">Target Group:</span>
                  <span className="font-bold text-slate-900">{activeModalService.suitableAgeGroup}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-500">Session Length:</span>
                  <span className="font-bold text-slate-900">{activeModalService.sessionDuration}</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-slate-200">
                  <span className="font-semibold text-slate-500">Fee Arrangement:</span>
                  <span className="font-extrabold text-blue-700">{activeModalService.price}</span>
                </div>
                {activeModalService.priceNote && (
                  <p className="text-[11px] text-slate-500 italic pt-1">
                    *{activeModalService.priceNote}
                  </p>
                )}
              </div>

              <div className="pt-2 flex gap-3">
                <a
                  href={generateWhatsAppDirectChatUrl(siteConfig.whatsapp, siteConfig.doctorName, `Hello Dr. Safeer, I would like more information on ${activeModalService.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-teal-500 hover:bg-teal-600 text-white text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-center space-x-1.5 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ask on WhatsApp</span>
                </a>
                <button
                  onClick={() => {
                    const name = activeModalService.name;
                    setActiveModalService(null);
                    openBookingModalWithService(name);
                  }}
                  className="flex-1 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-center space-x-1.5 transition-colors shadow-md shadow-blue-200"
                >
                  <CalendarCheck2 className="w-4 h-4 text-blue-100" />
                  <span>Book Session</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};
