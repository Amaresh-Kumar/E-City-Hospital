import React, { useState } from 'react';
import { 
  ShieldCheck, CreditCard, Calculator, CheckCircle2, Phone, FileText, ArrowRight
} from 'lucide-react';
import { EMPANELLED_INSURANCES, HOSPITAL_INFO } from '../data/hospitalData';

export default function InsuranceTpaSection() {
  // EMI Calculator State
  const [treatmentCost, setTreatmentCost] = useState(60000);
  const [tenure, setTenure] = useState(6);

  const monthlyEmi = Math.round(treatmentCost / tenure);

  return (
    <section id="insurance" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>100% Cashless Medical Claims</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Insurance & Hassle-Free Payments
          </h2>
          <p className="text-slate-600 text-base">
            Never let financial worries delay critical medical treatment. We are empanelled with all major insurance companies and offer 0% interest Bajaj Finserv EMI.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Insurance & TPA Grid */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-card">
              <h3 className="text-lg font-bold text-navy-950 mb-3 flex items-center justify-between">
                <span>Empanelled Insurers & TPAs</span>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                  Instant Pre-Auth Desk
                </span>
              </h3>
              
              <p className="text-xs text-slate-500 mb-4">
                Our in-hospital insurance desk operates 24/7 to process pre-authorization approvals within 60 minutes for planned and emergency admissions.
              </p>

              {/* TPA Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {EMPANELLED_INSURANCES.map((ins, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2 hover:bg-slate-100 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="text-xs font-semibold text-slate-800 line-clamp-1">{ins}</span>
                  </div>
                ))}
              </div>

              {/* 4 Steps Claim Process */}
              <div className="mt-6 pt-5 border-t border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  How Cashless Works (4 Easy Steps)
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-xs font-extrabold text-caringPink-600">01</span>
                    <p className="text-[11px] font-bold text-slate-800 mt-1">Show Card</p>
                    <p className="text-[10px] text-slate-500">Submit TPA / policy ID card at admission</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-xs font-extrabold text-caringPink-600">02</span>
                    <p className="text-[11px] font-bold text-slate-800 mt-1">Pre-Auth</p>
                    <p className="text-[10px] text-slate-500">Hospital sends treatment estimate</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-xs font-extrabold text-caringPink-600">03</span>
                    <p className="text-[11px] font-bold text-slate-800 mt-1">Cashless Care</p>
                    <p className="text-[10px] text-slate-500">Undergo treatment with zero upfront deposit</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-xs font-extrabold text-caringPink-600">04</span>
                    <p className="text-[11px] font-bold text-slate-800 mt-1">Discharge</p>
                    <p className="text-[10px] text-slate-500">Final bill settled directly by your insurer</p>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Right: Interactive Bajaj 0% EMI Calculator */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-navy-900 to-navy-950 text-white p-6 rounded-3xl shadow-xl border border-navy-800 space-y-6">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-caringPink-600/30 flex items-center justify-center text-caringPink-300">
                    <Calculator className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-caringPink-400">
                    Bajaj Finserv Health EMI
                  </span>
                </div>
                <span className="text-xs font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-md border border-emerald-400/30">
                  0% Interest
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold">Planned Surgery EMI Calculator</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Spread the cost of surgery, delivery, or implants over flexible monthly installments.
                </p>
              </div>

              {/* Slider for Cost */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300">Estimated Treatment Cost:</span>
                  <span className="text-base font-extrabold text-white">₹{treatmentCost.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="20000"
                  max="300000"
                  step="5000"
                  value={treatmentCost}
                  onChange={(e) => setTreatmentCost(Number(e.target.value))}
                  className="w-full accent-caringPink-500 cursor-pointer h-2 bg-navy-800 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>₹20,000</span>
                  <span>₹1,50,000</span>
                  <span>₹3,00,000</span>
                </div>
              </div>

              {/* Tenure Selection */}
              <div className="space-y-2">
                <label className="text-xs text-slate-300 font-medium">Select Tenure (Months):</label>
                <div className="grid grid-cols-4 gap-2">
                  {[3, 6, 9, 12].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setTenure(m)}
                      className={`py-2 rounded-xl text-xs font-bold transition-all ${
                        tenure === m
                          ? 'bg-caringPink-600 text-white shadow-md'
                          : 'bg-navy-800 text-slate-300 hover:bg-navy-700'
                      }`}
                    >
                      {m} Months
                    </button>
                  ))}
                </div>
              </div>

              {/* Monthly EMI Result Display */}
              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-300 font-medium">Monthly Installment</p>
                  <p className="text-2xl font-extrabold text-caringPink-300">
                    ₹{monthlyEmi.toLocaleString('en-IN')}
                    <span className="text-xs text-slate-300 font-normal"> / month</span>
                  </p>
                </div>
                <div className="text-right text-[11px] text-slate-300">
                  <p>Down Payment: <strong className="text-white">₹0</strong></p>
                  <p>Processing Fee: <strong className="text-white">Zero</strong></p>
                </div>
              </div>

              {/* WhatsApp Helpdesk */}
              <a
                href={`https://wa.me/${HOSPITAL_INFO.contacts.whatsapp}?text=Hello%20E-City%20Hospitals%2C%20I%20would%20like%20to%20check%20cashless%20insurance%20or%20Bajaj%20EMI%20eligibility%20for%20my%20treatment.`}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-caringPink-600 hover:bg-caringPink-700 text-white font-bold py-3 px-4 rounded-xl text-xs transition-all shadow-md"
              >
                <span>Check EMI & Insurance Coverage on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
