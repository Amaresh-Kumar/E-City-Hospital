import React, { useState } from 'react';
import { 
  HOSPITAL_GALLERY, HOSPITAL_INFO 
} from '../data/hospitalData';
import { 
  Building2, Camera, Eye, X, ChevronRight, CheckCircle2, ShieldCheck, ExternalLink, Copy, Check, MapPin
} from 'lucide-react';

export default function HospitalGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [copiedUrl, setCopiedUrl] = useState(null);

  const categories = [
    'All',
    'Exterior & Entrance',
    'Lobby & Reception',
    'Critical Care & Wards',
    'Diagnostics & Pharmacy'
  ];

  const filteredGallery = HOSPITAL_GALLERY.filter((item) => {
    if (activeCategory === 'All') return true;
    return item.category === activeCategory;
  });

  const handleCopyLink = (url) => {
    const fullUrl = window.location.origin + url;
    navigator.clipboard.writeText(fullUrl).then(() => {
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 2500);
    });
  };

  return (
    <section id="gallery" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Real Google Maps Verified Photos</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Real Infrastructure & Facility Photos
          </h2>
          
          <p className="text-slate-600 text-base">
            Authentic photographs of E-City Hospitals taken directly from the official Google Maps location listing: daytime facade, reception, in-house pharmacy, inpatient ICU wards, digital X-ray, and ambulance.
          </p>

          <div className="pt-2">
            <a
              href={HOSPITAL_INFO.address.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-navy-900 bg-white border border-slate-300 hover:border-slate-400 px-4 py-2 rounded-xl shadow-sm transition-all"
            >
              <MapPin className="w-3.5 h-3.5 text-rose-600" />
              <span>View E-CITY HOSPITALS on Google Maps</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-navy-900 text-white shadow-md shadow-navy-900/20'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              {/* Photo Frame (Click to open modal) */}
              <div 
                onClick={() => setSelectedPhoto(item)}
                className="relative h-60 overflow-hidden bg-slate-900 cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = "/images/real-hospital/facade-day.jpg";
                  }}
                />
                
                {/* Gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

                {/* Top Badge */}
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-600 text-white shadow-sm flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Google Maps Photo</span>
                </span>

                {/* Hover overlay hint */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-navy-900/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-4 h-4" />
                </div>

                {/* Bottom title inside frame */}
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="text-base font-bold text-white group-hover:text-caringPink-300 transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Caption & Direct Image Links */}
              <div className="p-4 bg-white flex-1 flex flex-col justify-between space-y-3">
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {item.caption}
                </p>

                {/* Actions: View Photo & Direct Image URL Link */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedPhoto(item)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-caringPink-600 hover:text-caringPink-700"
                  >
                    <span>View Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopyLink(item.image)}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 text-[11px]"
                      title="Copy Image URL Link"
                    >
                      {copiedUrl === item.image ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <a
                      href={item.image}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[11px] transition-colors"
                      title="Open Image URL directly in new tab"
                    >
                      <span>Image URL</span>
                      <ExternalLink className="w-3 h-3 text-slate-500" />
                    </a>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Modal Lightbox */}
        {selectedPhoto && (
          <div 
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-navy-950/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          >
            <div 
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-navy-950/70 text-white hover:bg-navy-950 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-[420px] sm:h-[480px] bg-slate-950 flex items-center justify-center">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 bg-white space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{selectedPhoto.tag}</span>
                    </span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs text-slate-500 font-medium">{selectedPhoto.category}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopyLink(selectedPhoto.image)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700"
                    >
                      {copiedUrl === selectedPhoto.image ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Link Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Image URL</span>
                        </>
                      )}
                    </button>

                    <a
                      href={selectedPhoto.image}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold shadow-sm"
                    >
                      <span>Open Full Image URL</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-navy-950">{selectedPhoto.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{selectedPhoto.caption}</p>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
