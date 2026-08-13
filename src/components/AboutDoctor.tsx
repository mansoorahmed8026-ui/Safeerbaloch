import React from 'react';
import { useConfig } from '../context/ConfigContext';
import { Award, GraduationCap, Building2, Globe2, Briefcase, CheckCircle, HeartPulse, UserCheck } from 'lucide-react';

export const AboutDoctor: React.FC = () => {
  const { siteConfig, openBookingModalWithService } = useConfig();

  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            About the Clinician
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Meet <span className="text-blue-700">{siteConfig.doctorName}</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Certified Speech-Language Pathologist dedicated to restoring communication clarity, confidence, and quality of life for speech delay and communication disorders.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Doctor Profile Card */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm relative space-y-6 text-left">
              
              {/* Doctor Avatar / Photo */}
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 mx-auto rounded-2xl overflow-hidden shadow-md border-4 border-slate-100 bg-slate-100">
                <img
                  src={siteConfig.doctorPhoto}
                  alt={siteConfig.doctorName}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Basic Info */}
              <div className="text-center space-y-1">
                <h3 className="text-2xl font-bold text-slate-900">{siteConfig.doctorName}</h3>
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">{siteConfig.professionalTitle}</p>
                <p className="text-xs text-slate-500 font-medium">{siteConfig.clinicName} • {siteConfig.city}</p>
              </div>

              {/* Key Credentials Badges List */}
              <div className="space-y-3 pt-2 text-sm text-slate-700">
                <div className="flex items-start space-x-3 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <GraduationCap className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase">Qualification</span>
                    <span className="font-semibold text-slate-800">{siteConfig.qualifications}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <Briefcase className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase">Clinical Experience</span>
                    <span className="font-semibold text-slate-800">{siteConfig.experienceYears} Years Clinical Practice</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <Building2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase">Institutional Registration</span>
                    <span className="font-semibold text-slate-800">{siteConfig.registration}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <Globe2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase">Consultation Languages</span>
                    <span className="font-semibold text-slate-800">{siteConfig.languages}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => openBookingModalWithService()}
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-xl text-sm transition-all shadow-md shadow-blue-200"
                >
                  Consult Dr. Safeer Mengal
                </button>
              </div>

            </div>
          </div>

          {/* Right Column: Bio & Areas of Expertise */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Biography */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-slate-900 flex items-center space-x-2">
                <HeartPulse className="w-6 h-6 text-blue-700" />
                <span>Professional Background</span>
              </h3>
              <p className="text-slate-600 leading-relaxed text-base">
                {siteConfig.bio}
              </p>
              <p className="text-slate-600 leading-relaxed text-sm bg-slate-50 p-4 rounded-r-xl border-l-4 border-amber-400">
                At <strong>{siteConfig.clinicName}</strong> in {siteConfig.city}, every patient undergoes a thorough clinical assessment to pinpoint specific speech, voice, or language challenges. Therapy plans are customized to match individual needs and developmental ages.
              </p>
            </div>

            {/* Specialization Box */}
            <div className="p-5 bg-teal-50/60 rounded-2xl border border-teal-100 space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wide text-teal-900">Clinical Focus</span>
              <p className="text-sm font-semibold text-slate-800">
                {siteConfig.specialization}
              </p>
            </div>

            {/* Areas of Expertise Grid */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
                <Award className="w-5 h-5 text-amber-500" />
                <span>Areas of Expertise</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {siteConfig.expertiseAreas.map((area, idx) => (
                  <div
                    key={idx}
                    className="flex items-center space-x-3 bg-white p-3.5 rounded-xl border border-slate-200/90 hover:border-teal-300 hover:shadow-xs transition-all"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-sm font-semibold text-slate-800">{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Educational Disclaimer Note */}
            <p className="text-xs text-slate-500 italic pt-2">
              * Note: Information displayed represents official clinic details provided by Dr. Safeer Mengal clinic, Mansehra, Pakistan.
            </p>

          </div>

        </div>
      </div>
    </section>
  );
};
