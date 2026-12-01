import React, { useState } from 'react';
import { 
  Search, Star, Calendar, Video, Clock, Award, CheckCircle2, ChevronRight, User
} from 'lucide-react';
import { DOCTORS } from '../data/hospitalData';

export default function DoctorsDirectory({ onBookDoctor, onVideoConsultDoctor }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All', 'Medicine', 'Surgery', 'Super Speciality', 'Orthopaedics', 'Women & Child', 'Emergency', 'Rehab'
  ];

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.speciality.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.qualifications.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;
    if (selectedCategory === 'All') return true;
    return doc.category === selectedCategory;
  });

  return (
    <section id="doctors" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-caringPink-50 border border-caringPink-200 text-caringPink-700 text-xs font-bold uppercase tracking-wider">
            <span>Specialist Consultants</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Meet Our Expert Medical Faculty
          </h2>
          <p className="text-slate-600 text-base">
            Over 30 highly qualified consultants holding MD, MS, DM, MCh, DNB, and Fellowship credentials, dedicated to compassionate healing.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-caringPink-600 text-white shadow-md shadow-caringPink-600/25'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by doctor name, specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-caringPink-500 shadow-sm"
            />
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover transition-all duration-300 p-6 flex flex-col justify-between"
            >
              <div>
                {/* Doctor Header: Real Photo Portrait, Name & Ratings */}
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-navy-800 to-navy-950 text-white font-extrabold text-lg flex items-center justify-center shadow-md shadow-navy-900/20 shrink-0 border-2 border-white ring-1 ring-slate-200">
                    {doc.photo ? (
                      <img
                        src={doc.photo}
                        alt={doc.name}
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    ) : (
                      doc.avatar
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-bold text-caringPink-600 uppercase tracking-wider">
                        {doc.category}
                      </span>
                      <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-500" />
                        <span>{doc.rating}</span>
                        <span className="text-slate-400 font-normal">({doc.reviews})</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-navy-950 truncate mt-0.5">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-1">{doc.qualifications}</p>
                  </div>
                </div>

                {/* Speciality Badge & About */}
                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                  <div className="inline-block px-2.5 py-1 rounded-md bg-navy-50 text-navy-900 text-xs font-semibold">
                    {doc.speciality}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {doc.about}
                  </p>
                </div>

                {/* OPD Timing */}
                <div className="mt-3 py-2 px-3 rounded-xl bg-slate-50 text-slate-700 text-xs flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span className="truncate">{doc.opd}</span>
                </div>
              </div>

              {/* Bottom Action Buttons */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2">
                <button
                  onClick={() => onBookDoctor(doc.name, doc.speciality)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold py-2.5 px-3 rounded-xl transition-all shadow-sm"
                >
                  <Calendar className="w-3.5 h-3.5 text-caringPink-400" />
                  <span>Hospital Visit</span>
                </button>

                {doc.telehealth && (
                  <button
                    onClick={() => onVideoConsultDoctor(doc.name, doc.speciality)}
                    className="inline-flex items-center justify-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold py-2.5 px-3 rounded-xl transition-all border border-blue-200"
                    title="Consult via Video Call"
                  >
                    <Video className="w-3.5 h-3.5 text-blue-600" />
                    <span>Video</span>
                  </button>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
