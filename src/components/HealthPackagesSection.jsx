import React, { useState } from 'react';
import { 
  HEALTH_PACKAGES, LAB_TESTS_CATALOG, HOSPITAL_INFO 
} from '../data/hospitalData';
import { 
  Check, ShieldCheck, Clock, Search, ArrowRight, FlaskConical, AlertCircle, Phone, MessageSquare
} from 'lucide-react';

export default function HealthPackagesSection({ onBookPackage }) {
  const [activeTab, setActiveTab] = useState('packages');
  const [labSearch, setLabSearch] = useState('');

  return (
    <section id="packages" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <FlaskConical className="w-3.5 h-3.5 text-emerald-600" />
            <span>24/7 NABL-Grade Diagnostic Lab</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Preventive Health Checkups & Lab Tests
          </h2>
          <p className="text-slate-600 text-base">
            Early detection saves lives. Get routine blood tests, digital X-rays, ultrasound, and comprehensive wellness profiles with quick reports on WhatsApp.
          </p>
        </div>

        {/* View Switcher: Packages vs Individual Tests */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-100 p-1.5 rounded-2xl flex items-center gap-2">
            <button
              onClick={() => setActiveTab('packages')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'packages'
                  ? 'bg-white text-navy-950 shadow-sm'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              Master Health Packages
            </button>
            <button
              onClick={() => setActiveTab('individual')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'individual'
                  ? 'bg-white text-navy-950 shadow-sm'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              Search All Blood & Imaging Tests
            </button>
          </div>
        </div>

        {/* TAB 1: Health Checkup Packages */}
        {activeTab === 'packages' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HEALTH_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative rounded-3xl bg-white border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                  pkg.popular
                    ? 'border-caringPink-500 shadow-xl shadow-caringPink-600/10 ring-2 ring-caringPink-500/20'
                    : 'border-slate-200 shadow-card hover:shadow-card-hover'
                }`}
              >
                {/* Popular Ribbon */}
                {pkg.popular && (
                  <div className="bg-gradient-to-r from-caringPink-600 to-caringPink-700 text-white text-[11px] font-extrabold py-1.5 px-4 text-center tracking-wider uppercase">
                    ⭐ Recommended for Professionals
                  </div>
                )}

                <div className="p-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-caringPink-600 bg-caringPink-50 px-2.5 py-1 rounded-full">
                    {pkg.badge}
                  </span>

                  <h3 className="text-xl font-extrabold text-navy-950 mt-3">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{pkg.target}</p>

                  {/* Pricing Box */}
                  <div className="mt-4 pb-4 border-b border-slate-100 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-navy-950">{pkg.price}</span>
                    <span className="text-sm text-slate-400 line-through">{pkg.originalPrice}</span>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                      {pkg.discount}
                    </span>
                  </div>

                  <div className="mt-2 text-xs font-bold text-slate-700">
                    Includes {pkg.parametersCount}:
                  </div>

                  {/* Test List */}
                  <ul className="mt-3 space-y-2">
                    {pkg.tests.map((t, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Preparation Note */}
                  <div className="mt-5 p-3 rounded-xl bg-slate-50 text-[11px] text-slate-600 flex items-start gap-2 border border-slate-100">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span><strong>Prep:</strong> {pkg.prepInstructions}</span>
                  </div>
                </div>

                {/* Bottom Booking Button */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => onBookPackage(pkg.name)}
                    className={`w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                      pkg.popular
                        ? 'bg-caringPink-600 hover:bg-caringPink-700 text-white shadow-md shadow-caringPink-600/30'
                        : 'bg-navy-900 hover:bg-navy-800 text-white'
                    }`}
                  >
                    <span>Book {pkg.name.split(' ')[0]} Package</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* TAB 2: Individual Lab Tests Directory */}
        {activeTab === 'individual' && (
          <div className="space-y-6">
            
            {/* Search Box */}
            <div className="max-w-md mx-auto relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search test name (e.g. CBC, Lipid, Dengue, ECG)..."
                value={labSearch}
                onChange={(e) => setLabSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-caringPink-500 shadow-sm"
              />
            </div>

            {/* Test Tables */}
            <div className="space-y-6">
              {LAB_TESTS_CATALOG.map((group, gIdx) => {
                const filteredItems = group.items.filter(i => 
                  i.name.toLowerCase().includes(labSearch.toLowerCase())
                );

                if (filteredItems.length === 0) return null;

                return (
                  <div key={gIdx} className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                    <h3 className="text-base font-bold text-navy-950 mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-caringPink-600"></span>
                      <span>{group.category}</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {filteredItems.map((test, idx) => (
                        <div key={idx} className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                          <div>
                            <h4 className="text-xs font-bold text-slate-900">{test.name}</h4>
                            <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500">
                              <span>⏱ {test.turnaround}</span>
                              <span>•</span>
                              <span>Fasting: {test.fasting}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-extrabold text-navy-950">{test.price}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Home Collection Note */}
            <div className="p-4 rounded-2xl bg-navy-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-sm">Need Home Sample Collection in Electronic City?</h4>
                <p className="text-xs text-slate-300">Phlebotomist visits your doorstep with sterile safety protocols.</p>
              </div>
              <a
                href={`https://wa.me/${HOSPITAL_INFO.contacts.whatsapp}?text=Hello%20E-City%20Hospitals%2C%20I%20need%20to%20book%20a%20home%20sample%20collection%20for%20lab%20tests.`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs whitespace-nowrap shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Book Home Collection on WhatsApp</span>
              </a>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
