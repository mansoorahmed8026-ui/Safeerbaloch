import React from 'react';
import { ConfigProvider } from './context/ConfigContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutDoctor } from './components/AboutDoctor';
import { ServicesSection } from './components/ServicesSection';
import { ConditionsSection } from './components/ConditionsSection';
import { FeesSection } from './components/FeesSection';
import { ClinicInfoSection } from './components/ClinicInfoSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  return (
    <ConfigProvider>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-teal-700 selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <AboutDoctor />
          <ServicesSection />
          <ConditionsSection />
          <FeesSection />
          <ClinicInfoSection />
          <TestimonialsSection />
          <FAQSection />
          <GallerySection />
          <ContactSection />
        </main>
        <Footer />
        
        {/* Overlays & Modals */}
        <BookingModal />
        <FloatingWhatsApp />
        <AdminDashboard />
      </div>
    </ConfigProvider>
  );
}
