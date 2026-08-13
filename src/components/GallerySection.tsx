import React, { useState } from 'react';
import { useConfig } from '../context/ConfigContext';
import { GalleryItem } from '../types';
import { Image as ImageIcon, Maximize2, X, ShieldCheck } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const { siteConfig } = useConfig();
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  if (!siteConfig.gallery || siteConfig.gallery.length === 0) return null;

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Clinic Environment
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Speech Clinic & Therapy Rooms
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Take a look inside Dr SAFEER MENGAL clinic in Mansehra — designed for comfort, child engagement, and professional speech evaluations.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.gallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative h-60 rounded-2xl overflow-hidden bg-slate-200 border border-slate-200 shadow-2xs cursor-pointer"
            >
              <img
                src={item.imageUrl}
                alt={item.altText || item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end text-white text-left">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">{item.category}</span>
                <h4 className="text-sm font-bold">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* Privacy Note */}
        <div className="mt-6 text-center text-xs text-slate-400 flex items-center justify-center space-x-1">
          <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
          <span>Patient Privacy: Clinic photos depict consultation rooms and equipment only. No patient images are publicly displayed.</span>
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative max-w-3xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 text-left">
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 bg-slate-800 text-white p-2 rounded-full hover:bg-slate-700 transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[70vh] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="max-h-[70vh] w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-5 text-white space-y-1">
              <span className="text-xs font-semibold text-teal-400 uppercase">{lightboxItem.category}</span>
              <h3 className="text-lg font-bold">{lightboxItem.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
