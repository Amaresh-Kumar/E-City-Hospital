import React, { useState, useEffect } from 'react';
import { 
  Phone, Mail, Clock, MapPin, Menu, X, Calendar, Video, ShieldCheck, ChevronRight, Camera
} from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import HospitalLogo from './HospitalLogo';

export default function Navbar({ onOpenAppointment, activeSection, setActiveSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Departments', href: '#departments', id: 'departments' },
    { label: 'Hospital Photos', href: '#gallery', id: 'gallery', badge: 'Real Tour' },
    { label: 'Doctors', href: '#doctors', id: 'doctors' },
    { label: 'Health Packages', href: '#packages', id: 'packages' },
    { label: 'Robotic Surgery', href: '#robotic', id: 'robotic' },
    { label: 'Child Vaccines', href: '#vaccination', id: 'vaccination' },
    { label: 'Cashless & TPAs', href: '#insurance', id: 'insurance' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href, id) => {
    setMobileMenuOpen(false);
    if (setActiveSection) setActiveSection(id);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Bar - Emergency and Quick Contact */}
      <div className="bg-navy-950 text-slate-200 text-xs py-2 px-4 sm:px-6 border-b border-navy-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          {/* Emergency Hotline */}
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <a 
              href={`tel:${HOSPITAL_INFO.contacts.emergencyTel}`} 
              className="inline-flex items-center gap-2 font-semibold text-rose-400 hover:text-rose-300 bg-rose-950/60 hover:bg-rose-900/60 px-2.5 py-1 rounded-full border border-rose-800/60 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 pulse-emergency"></span>
              <span>24/7 Emergency:</span>
              <span className="font-bold tracking-wider">{HOSPITAL_INFO.contacts.emergency}</span>
            </a>
            
            <a 
              href={`mailto:${HOSPITAL_INFO.contacts.email}`} 
              className="hidden md:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{HOSPITAL_INFO.contacts.email}</span>
            </a>
          </div>

          {/* Opening & Map */}
          <div className="flex items-center gap-4 text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-caringPink-400" />
              <span>Open 24 × 7</span>
            </span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <a 
              href={HOSPITAL_INFO.address.googleMapsUrl} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-caringPink-400" />
              <span>Electronic City, Bengaluru</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all duration-200 ${
        isScrolled ? 'shadow-md py-2.5' : 'py-3'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo & Brand Identity */}
          <a href="#home" className="group">
            <HospitalLogo className="h-10 w-10 sm:h-12 sm:w-12" />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-0.5 xl:gap-1.5">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href, item.id);
                }}
                className={`relative px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'text-caringPink-600 bg-caringPink-50 font-semibold'
                    : 'text-slate-700 hover:text-navy-900 hover:bg-slate-100/70'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-1 px-1.5 py-0.2 rounded-full text-[9px] font-extrabold bg-blue-100 text-blue-700">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden xl:flex items-center gap-3">
            <a 
              href={`tel:${HOSPITAL_INFO.contacts.appointmentsTel}`} 
              className="hidden xl:inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-navy-900 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <Phone className="w-4 h-4 text-caringPink-600" />
              <span>{HOSPITAL_INFO.contacts.appointments[0]}</span>
            </a>

            <button
              onClick={() => onOpenAppointment()}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-caringPink-600 to-caringPink-700 hover:from-caringPink-700 hover:to-caringPink-800 text-white text-xs xl:text-sm font-semibold px-4 py-2.5 rounded-xl shadow-md shadow-caringPink-600/25 hover:shadow-lg hover:shadow-caringPink-600/35 transition-all active:scale-[0.98]"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 shadow-xl px-4 py-6 space-y-4">
          <div className="grid grid-cols-1 gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href, item.id);
                }}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-caringPink-600"
              >
                <span className="flex items-center gap-2">
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700">
                      {item.badge}
                    </span>
                  )}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAppointment();
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-caringPink-600 hover:bg-caringPink-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Hospital / Video Appointment</span>
            </button>

            <a
              href={`tel:${HOSPITAL_INFO.contacts.emergencyTel}`}
              className="w-full inline-flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold py-2.5 px-4 rounded-xl"
            >
              <Phone className="w-4 h-4" />
              <span>Emergency: 96060 48472</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
