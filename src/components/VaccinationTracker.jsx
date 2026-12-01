import React, { useState } from 'react';
import { 
  VACCINATION_SCHEDULE, HOSPITAL_INFO 
} from '../data/hospitalData';
import { 
  Baby, Search, Check, Calendar, Printer, Shield, Heart, ArrowRight
} from 'lucide-react';

export default function VaccinationTracker({ onBookVaccination }) {
  const [filterAgeGroup, setFilterAgeGroup] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSchedule = VACCINATION_SCHEDULE.filter((item) => {
    const matchesSearch = item.age.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.vaccines.some(v => v.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          item.details.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    if (filterAgeGroup === 'All') return true;
    if (filterAgeGroup === 'Infants (0-12 Mo)') {
      return item.age.includes('Birth') || item.age.includes('Weeks') || item.age.includes('6 Months') || item.age.includes('9 Months') || item.age.includes('11 Months') || item.age.includes('12 Months');
    }
    if (filterAgeGroup === 'Toddlers (1-3 Yrs)') {
      return item.age.includes('15 Months') || item.age.includes('17') || item.age.includes('18') || item.age.includes('2 Years');
    }
    if (filterAgeGroup === 'Kids & Teens (4-10+ Yrs)') {
      return item.age.includes('4 Yrs') || item.age.includes('5 Years') || item.age.includes('9+') || item.age.includes('10 Years');
    }
    return true;
  });

  return (
    <section id="vaccination" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 border border-pink-200 text-caringPink-700 text-xs font-bold uppercase tracking-wider">
            <Baby className="w-3.5 h-3.5 text-caringPink-600" />
            <span>IAP Recommended Protocol</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Child Immunization Tracker & Schedule
          </h2>
          <p className="text-slate-600 text-base">
            Our paediatric department follows the Indian Academy of Paediatrics (IAP) immunization guidelines with temperature-controlled cold chain vaccine storage.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {['All', 'Infants (0-12 Mo)', 'Toddlers (1-3 Yrs)', 'Kids & Teens (4-10+ Yrs)'].map((group) => (
              <button
                key={group}
                onClick={() => setFilterAgeGroup(group)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  filterAgeGroup === group
                    ? 'bg-caringPink-600 text-white shadow-md shadow-caringPink-600/25'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {group}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search vaccine name (e.g. MMR, Polio)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-caringPink-500"
              />
            </div>

            <button
              onClick={() => window.print()}
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100"
              title="Print Schedule"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Interactive Timeline List */}
        <div className="space-y-4">
          {filteredSchedule.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-50 hover:bg-pink-50/40 border border-slate-200 hover:border-pink-200 rounded-2xl p-5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              {/* Age Milestone */}
              <div className="md:w-48 shrink-0 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-caringPink-100 text-caringPink-600 font-bold flex items-center justify-center shrink-0">
                  <Baby className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Milestone</span>
                  <h4 className="text-base font-extrabold text-navy-950">{item.age}</h4>
                </div>
              </div>

              {/* Vaccine Chips */}
              <div className="flex-1">
                <div className="flex flex-wrap gap-2">
                  {item.vaccines.map((vax, vIdx) => (
                    <span
                      key={vIdx}
                      className="px-3 py-1 rounded-lg text-xs font-bold bg-white text-navy-900 border border-slate-200 shadow-sm"
                    >
                      {vax}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-2">{item.details}</p>
              </div>

              {/* Book CTA */}
              <div className="shrink-0 flex items-center gap-2">
                <button
                  onClick={() => onBookVaccination(item.age)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-caringPink-600 hover:bg-caringPink-700 text-white shadow-sm transition-all"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Vaccine Slot</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Paediatric Guidance Banner */}
        <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base font-bold">Cold Chain Vaccine Quality Guarantee</h4>
            <p className="text-xs text-slate-300">
              All pediatric vaccines are kept strictly between 2°C and 8°C under continuous digital data-logger temperature monitoring.
            </p>
          </div>
          <button
            onClick={() => onBookVaccination('Paediatric Immunization')}
            className="inline-flex items-center gap-2 bg-caringPink-600 hover:bg-caringPink-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs whitespace-nowrap shadow-md"
          >
            <span>Consult Dr. Nanda Kishore (Paediatrician)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
