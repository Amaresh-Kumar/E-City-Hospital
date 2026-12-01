import React, { useState } from 'react';
import { 
  DEPARTMENTS, DOCTORS 
} from '../data/hospitalData';
import { 
  Search, ArrowRight, CheckCircle, ShieldAlert, Sparkles, 
  Stethoscope, X, User, Calendar
} from 'lucide-react';

export default function CentresOfExcellence({ onBookDepartment }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState(null);

  const filterTabs = ['All', 'Critical Care', 'Surgery & Robotic', 'Super Speciality', 'Women & Child', 'Diagnostics'];

  const filteredDepartments = DEPARTMENTS.filter((dept) => {
    const matchesSearch = dept.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          dept.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          dept.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (activeFilter === 'All') return true;
    if (activeFilter === 'Critical Care') return dept.id === 'emergency' || dept.id === 'icu';
    if (activeFilter === 'Surgery & Robotic') return dept.id === 'robotic-surgery' || dept.id === 'general-surgery' || dept.id === 'orthopaedics' || dept.id === 'ent';
    if (activeFilter === 'Super Speciality') return dept.id === 'cardiology' || dept.id === 'neurology' || dept.id === 'urology' || dept.id === 'nephrology' || dept.id === 'gastroenterology' || dept.id === 'pulmonology';
    if (activeFilter === 'Women & Child') return dept.id === 'obg' || dept.id === 'paediatrics';
    if (activeFilter === 'Diagnostics') return dept.id === 'dermatology' || dept.id === 'physiotherapy';
    return true;
  });

  return (
    <section id="departments" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-50 border border-navy-100 text-navy-800 text-xs font-bold uppercase tracking-wider">
            <span>Centres of Excellence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Complete Medical Care Under One Roof
          </h2>
          <p className="text-slate-600 text-base">
            Over 23 clinical departments staffed by MD, MS, DM, MCh, DNB, and FRCS qualified specialists with 24/7 diagnostic support.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeFilter === tab
                    ? 'bg-navy-900 text-white shadow-md shadow-navy-900/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search specialities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-caringPink-500"
            />
          </div>
        </div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDepartments.map((dept) => (
            <div
              key={dept.id}
              className="group bg-white rounded-2xl border border-slate-200/90 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Department Image & Badge */}
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={dept.image}
                    alt={dept.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = "/images/hospital-sign.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"></div>
                  
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/90 backdrop-blur-md text-navy-900 shadow-sm">
                    {dept.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-navy-950 group-hover:text-caringPink-600 transition-colors">
                    {dept.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {dept.shortDesc}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
                    {dept.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-5 pt-0 border-t border-slate-100 flex items-center justify-between gap-2 mt-2">
                <button
                  onClick={() => setSelectedDept(dept)}
                  className="text-xs font-bold text-navy-800 hover:text-caringPink-600 transition-colors"
                >
                  Learn More
                </button>

                <button
                  onClick={() => onBookDepartment(dept.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-caringPink-50 text-caringPink-700 hover:bg-caringPink-600 hover:text-white transition-all"
                >
                  <span>Book Doctor</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Modal for Department Details */}
        {selectedDept && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
              
              <div className="relative h-48 bg-slate-100">
                <img
                  src={selectedDept.image}
                  alt={selectedDept.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/30 to-transparent"></div>
                
                <button
                  onClick={() => setSelectedDept(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white hover:bg-black/60"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-caringPink-600 text-white">
                    {selectedDept.badge}
                  </span>
                  <h3 className="text-2xl font-bold mt-1 text-white">{selectedDept.title}</h3>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Clinical Overview
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selectedDept.fullDesc}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Key Procedures & Equipment
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedDept.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-800">
                        <CheckCircle className="w-3.5 h-3.5 text-caringPink-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedDept(null)}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50"
                  >
                    Close
                  </button>

                  <button
                    onClick={() => {
                      const title = selectedDept.title;
                      setSelectedDept(null);
                      onBookDepartment(title);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-caringPink-600 hover:bg-caringPink-700 text-white text-xs font-bold shadow-md shadow-caringPink-600/30"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Appointment in {selectedDept.title.split(' ')[0]}</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
