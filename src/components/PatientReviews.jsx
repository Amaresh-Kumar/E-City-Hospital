import React from 'react';
import { 
  Star, Quote, CheckCircle2, ThumbsUp, MessageSquare
} from 'lucide-react';
import { PATIENT_REVIEWS, HOSPITAL_INFO } from '../data/hospitalData';

export default function PatientReviews() {
  return (
    <section className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-wider mb-2">
              <Star className="w-3.5 h-3.5 fill-amber-500" />
              <span>Real Patient Stories</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
              Trusted by Families Across Electronic City
            </h2>
          </div>

          {/* Google Review Badge Box */}
          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 shrink-0">
            <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center font-bold text-xl text-navy-950 border border-slate-200">
              G
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold text-navy-950">{HOSPITAL_INFO.stats.rating}</span>
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-500">{HOSPITAL_INFO.stats.reviewCount}+ Google Patient Reviews</p>
            </div>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PATIENT_REVIEWS.map((rev, idx) => (
            <div
              key={idx}
              className="bg-slate-50 hover:bg-slate-100/80 p-6 rounded-3xl border border-slate-200 flex flex-col justify-between transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400">{rev.date}</span>
                </div>

                <span className="inline-block px-2 py-0.5 rounded-md bg-caringPink-50 text-caringPink-700 text-[10px] font-bold uppercase tracking-wider mb-2">
                  {rev.tag}
                </span>

                <p className="text-xs text-slate-700 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-200 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-navy-900 text-white font-bold text-xs flex items-center justify-center">
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{rev.name}</h4>
                  <p className="text-[10px] text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified Patient
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
