import React, { useState } from 'react';
import { 
  ShieldCheck, PhoneCall, Calendar, Video, Stethoscope, 
  FlaskConical, Truck, Award, Star, ArrowRight, HeartPulse, CheckCircle2, Camera, MapPin
} from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

export default function HeroSection({ onOpenAppointment, onOpenVideoConsult }) {
  const [activeHeroImg, setActiveHeroImg] = useState(0);

  const heroImages = [
    {
      src: "/images/real-hospital/facade-day.jpg",
      title: "Real Hospital Building & Daytime Signage",
      subtitle: "Bilingual English & Kannada signage at Doddathoguru, Electronic City Phase 1",
      tag: "Google Maps Verified"
    },
    {
      src: "/images/real-hospital/reception-desk.jpg",
      title: "Registration & Patient Reception Lounge",
      subtitle: "Teal front desk with on-duty registration staff and triage",
      tag: "Hospital Reception"
    },
    {
      src: "/images/real-hospital/ambulance-day.jpg",
      title: "Hospital Ambulance at Front Entrance",
      subtitle: "Stationed on-site for 24/7 free emergency pickup across Electronic City",
      tag: "Free Ambulance"
    },
    {
      src: "/images/real-hospital/icu-ward.jpg",
      title: "ICU & Inpatient Ward Facilities",
      subtitle: "Bedside ultrasound diagnostic unit and multi-parameter vital monitors",
      tag: "ICU & Wards"
    },
    {
      src: "/images/real-hospital/facade-night.jpg",
      title: "Illuminated Hospital Facade at Night",
      subtitle: "Lit blue E-City Hospitals signage and 24/7 Emergency indicator",
      tag: "24/7 Night View"
    }
  ];

  return (
    <section id="home" className="relative pt-6 pb-16 md:pt-10 md:pb-24 overflow-hidden bg-gradient-to-b from-navy-50/60 via-white to-slate-50">
      {/* Subtle Background Glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-r from-blue-200/30 via-pink-200/20 to-purple-200/30 blur-3xl -z-10 pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline and CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Location & Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-caringPink-50 border border-caringPink-200 text-caringPink-700 text-xs sm:text-sm font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-caringPink-600 animate-pulse"></span>
              <span>Open 24 Hours</span>
              <span className="text-caringPink-300">•</span>
              <span>Doddathoguru, Electronic City</span>
            </div>

            {/* Main Title */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy-950 tracking-tight leading-[1.1]">
                Advanced Care, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-caringPink-600 via-purple-700 to-navy-800">
                  Close to Home.
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 max-w-2xl font-normal leading-relaxed pt-2">
                E-City Hospitals is a <span className="font-semibold text-navy-900">100-bed multi-speciality hospital</span> in Doddathoguru with <span className="font-semibold text-navy-900">30+ expert doctors</span>, robotic & laparoscopic surgery, adult ICU & neonatal NICU, 24/7 lab & pharmacy, and instant video consultations.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onOpenAppointment('hospital')}
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-caringPink-600 to-caringPink-700 hover:from-caringPink-700 hover:to-caringPink-800 text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-caringPink-600/30 hover:shadow-xl hover:shadow-caringPink-600/40 transition-all hover:-translate-y-0.5 active:translate-y-0 text-base"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Hospital Visit</span>
              </button>

              <button
                onClick={() => onOpenVideoConsult()}
                className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-50 text-navy-900 font-semibold px-5 py-3.5 rounded-xl border border-slate-300 shadow-sm hover:border-slate-400 transition-all hover:-translate-y-0.5 active:translate-y-0 text-base"
              >
                <Video className="w-5 h-5 text-caringPink-600" />
                <span>Video Consult</span>
              </button>

              <a
                href={`tel:${HOSPITAL_INFO.contacts.emergencyTel}`}
                className="inline-flex items-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold px-4 py-3.5 rounded-xl border border-rose-200 transition-all text-sm"
              >
                <PhoneCall className="w-4 h-4 text-rose-600" />
                <span>{HOSPITAL_INFO.contacts.emergency} Emergency</span>
              </a>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs font-semibold text-slate-700">All TPAs Cashless</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-600 shrink-0" />
                <span className="text-xs font-semibold text-slate-700">Free Ambulance 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-700">4.2 ★ (783+ Reviews)</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartPulse className="w-5 h-5 text-caringPink-600 shrink-0" />
                <span className="text-xs font-semibold text-slate-700">Bajaj No-Cost EMI</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase with Real Hospital Photos */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image with rounded border and shadow */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900">
                <img
                  src={heroImages[activeHeroImg].src}
                  alt={heroImages[activeHeroImg].title}
                  className="w-full h-[350px] sm:h-[430px] object-cover transition-all duration-700 hover:scale-105"
                />
                
                {/* Gradient Overlay for legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent"></div>

                {/* Top Badge Tag */}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-600 text-white shadow-md flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{heroImages[activeHeroImg].tag}</span>
                </span>

                {/* Interactive Real Photos Selector Tabs */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/50 backdrop-blur-md p-1.5 rounded-full">
                  {heroImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveHeroImg(idx)}
                      className={`h-2.5 rounded-full transition-all ${
                        activeHeroImg === idx ? 'w-6 bg-caringPink-400' : 'w-2.5 bg-white/50 hover:bg-white'
                      }`}
                      title={`View real photo ${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4 text-white p-4 rounded-2xl bg-navy-900/85 backdrop-blur-md border border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider uppercase text-emerald-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>Google Maps Location Photo</span>
                      </p>
                      <h4 className="text-base font-bold text-white mt-0.5">
                        {heroImages[activeHeroImg].title}
                      </h4>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-medium border border-emerald-400/30">
                      Open 24/7
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-1">
                    {heroImages[activeHeroImg].subtitle}
                  </p>
                </div>
              </div>

              {/* Floating Stat Card 1 - Beds & Doctors */}
              <div className="absolute -top-6 left-2 sm:-left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-caringPink-100 flex items-center justify-center text-caringPink-600 font-extrabold text-lg">
                  100
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Hospital Beds</p>
                  <p className="text-sm font-bold text-navy-950">30+ Specialists</p>
                </div>
              </div>

              {/* Floating Stat Card 2 - Video Consult badge */}
              <div className="absolute -bottom-6 right-2 sm:-right-4 bg-white p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Telehealth App</p>
                  <p className="text-sm font-bold text-navy-950">Instant Slot Booking</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* 4 Interactive Quick Action Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Emergency */}
          <div className="group relative bg-white p-5 rounded-2xl border border-rose-100 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <PhoneCall className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600">24/7 Critical</span>
            <h3 className="text-lg font-bold text-navy-950 mt-1">Emergency & Free Ambulance</h3>
            <p className="text-xs text-slate-500 mt-1">Zero wait-time trauma bay and free ambulance pickup in E-City.</p>
            <a 
              href={`tel:${HOSPITAL_INFO.contacts.emergencyTel}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 mt-3"
            >
              <span>Call 96060 48472</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Card 2: OPD Appointment */}
          <div 
            onClick={() => onOpenAppointment('hospital')}
            className="cursor-pointer group relative bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-caringPink-100 text-caringPink-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Calendar className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-caringPink-600">Doctor Visit</span>
            <h3 className="text-lg font-bold text-navy-950 mt-1">Book Hospital Appointment</h3>
            <p className="text-xs text-slate-500 mt-1">Consult with MD, MS, DM specialists across 23 clinical departments.</p>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-caringPink-600 group-hover:text-caringPink-700 mt-3">
              <span>Select Date & Doctor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: Video Consult */}
          <div 
            onClick={() => onOpenVideoConsult()}
            className="cursor-pointer group relative bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Video className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Telemedicine</span>
            <h3 className="text-lg font-bold text-navy-950 mt-1">HD Video Consultations</h3>
            <p className="text-xs text-slate-500 mt-1">Face-to-face specialist consultations, digital e-prescriptions on phone.</p>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 group-hover:text-blue-700 mt-3">
              <span>Connect in 10 mins</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 4: 24/7 Lab & Reports */}
          <a 
            href="#packages"
            className="group relative bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 block"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <FlaskConical className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Quick Diagnostics</span>
            <h3 className="text-lg font-bold text-navy-950 mt-1">24/7 Lab & Reports</h3>
            <p className="text-xs text-slate-500 mt-1">Full body health checkups, blood tests, X-Ray, Echo & reports on WhatsApp.</p>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 group-hover:text-emerald-700 mt-3">
              <span>View Packages</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </a>

        </div>

      </div>
    </section>
  );
}
