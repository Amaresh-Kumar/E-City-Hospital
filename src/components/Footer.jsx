import React from 'react';
import { 
  MapPin, Phone, Mail, Clock, ShieldCheck, Heart, ArrowUp, MessageSquare, Camera
} from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import HospitalLogo from './HospitalLogo';

export default function Footer({ onOpenAppointment }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-navy-950 text-slate-300 pt-16 pb-12 border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-navy-800/80">
            
            {/* Hospital Bio */}
            <div className="lg:col-span-4 space-y-4">
              <HospitalLogo 
                className="w-12 h-12"
                textColor="text-white"
                tagColor="text-caringPink-400"
              />

              <p className="text-xs text-slate-400 leading-relaxed">
                A 100-bed multi-speciality hospital in Electronic City, Bengaluru, equipped with 30+ specialists, 24/7 emergency trauma care, Level-III NICU & ICU, robotic and laparoscopic surgery, digital imaging, and cashless insurance.
              </p>

              <div className="pt-2 text-xs text-slate-400 font-medium font-sans">
                {HOSPITAL_INFO.kannadaName}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Quick Links</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#departments" className="hover:text-caringPink-400 transition-colors">Departments</a></li>
                <li><a href="#gallery" className="text-caringPink-300 hover:text-caringPink-400 font-semibold flex items-center gap-1"><span>Hospital Photos</span></a></li>
                <li><a href="#doctors" className="hover:text-caringPink-400 transition-colors">Our Doctors</a></li>
                <li><a href="#packages" className="hover:text-caringPink-400 transition-colors">Health Checkups</a></li>
                <li><a href="#telehealth" className="hover:text-caringPink-400 transition-colors">Video Consult</a></li>
                <li><a href="#vaccination" className="hover:text-caringPink-400 transition-colors">Child Vaccination</a></li>
                <li><a href="#insurance" className="hover:text-caringPink-400 transition-colors">Cashless Insurance</a></li>
                <li>
                  <button onClick={() => onOpenAppointment()} className="text-caringPink-400 hover:text-caringPink-300 font-semibold">
                    Book Appointment
                  </button>
                </li>
              </ul>
            </div>

            {/* Top Specialities */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Specialities</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>Emergency & Trauma (24/7)</li>
                <li>Adult ICU & Neonatal NICU</li>
                <li>Robotic & Laparoscopic Surgery</li>
                <li>Cardiology & 2D Echo</li>
                <li>Orthopaedics & Joint Replacement</li>
                <li>Obstetrics & Gynaecology (Maternity)</li>
                <li>Paediatrics & Immunization</li>
                <li>Neurology & Spine Surgery</li>
              </ul>
            </div>

            {/* Reach Us */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Hospital Campus</h4>
              <div className="space-y-2.5 text-xs text-slate-400">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-caringPink-400 shrink-0 mt-0.5" />
                  <span>
                    #47/13, Srinivasa Complex, Maha Yogi Vemana Road, Doddathoguru, Electronic City Phase 1, Bengaluru 560100
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-caringPink-400 shrink-0" />
                  <span>Appointments: 96060 48470</span>
                </p>
                <p className="flex items-center gap-2 text-rose-400 font-semibold">
                  <Phone className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>24/7 Emergency: 96060 48472</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-caringPink-400 shrink-0" />
                  <span>{HOSPITAL_INFO.contacts.email}</span>
                </p>
                <p className="flex items-center gap-2 text-emerald-400">
                  <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Open 24 Hours, 365 Days</span>
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Copyright & Badges */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} E-City Hospitals, Bengaluru. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-2 text-center text-slate-400 text-[11px]">
              <span>All Insurance Cashless</span>
              <span>•</span>
              <span>Bajaj Finserv EMI Available</span>
              <span>•</span>
              <span>Free Ambulance Pickup</span>
            </div>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-slate-300 hover:text-white transition-colors"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </footer>

      {/* Floating Bottom Quick Contacts */}
      <div className="fixed bottom-3 right-3 z-40 flex flex-row items-center gap-2 sm:bottom-5 sm:right-5 sm:flex-col sm:items-end sm:gap-3">
        {/* WhatsApp Floating Button */}
        <a
          href={`https://wa.me/${HOSPITAL_INFO.contacts.whatsapp}?text=Hello%20E-City%20Hospitals%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="group flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105"
          title="Chat on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 fill-current" />
          <span className="hidden sm:inline font-bold text-xs tracking-wide">
            Chat on WhatsApp
          </span>
        </a>

        {/* Emergency Floating Call Button */}
        <a
          href={`tel:${HOSPITAL_INFO.contacts.emergencyTel}`}
          aria-label={`Call emergency line ${HOSPITAL_INFO.contacts.emergency}`}
          className="flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white p-3 sm:px-4 sm:py-2.5 rounded-full shadow-2xl transition-all duration-300 border-2 border-white text-xs font-bold hover:scale-105"
        >
          <Phone className="w-5 h-5 sm:hidden" />
          <span className="sr-only sm:hidden">Call emergency line</span>
          <span className="hidden sm:inline-block w-2.5 h-2.5 rounded-full bg-white pulse-emergency"></span>
          <span className="hidden sm:inline">Emergency: {HOSPITAL_INFO.contacts.emergency}</span>
        </a>
      </div>
    </>
  );
}
