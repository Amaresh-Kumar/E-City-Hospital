import React, { useState } from 'react';
import { 
  MapPin, Phone, Mail, Clock, Navigation, MessageSquare, ChevronDown, ChevronUp, Send, CheckCircle2, ShieldAlert
} from 'lucide-react';
import { HOSPITAL_INFO, FAQS } from '../data/hospitalData';

export default function LocationContactSection({ onOpenAppointment }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMsg, setInquiryMsg] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setInquirySent(true);
    setTimeout(() => {
      setInquirySent(false);
      setInquiryName('');
      setInquiryPhone('');
      setInquiryMsg('');
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Contact & Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Info Column */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-50 border border-navy-100 text-navy-800 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-caringPink-600" />
              <span>Location & 24/7 Access</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
              Visit Us in Electronic City Phase 1
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              Centrally situated right off Maha Yogi Vemana Road, minutes away from Velankani Tech Park, Infosys campus, and Doddathoguru main market.
            </p>

            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600">Emergency & Ambulance</span>
                <p className="text-xl font-extrabold text-rose-700 mt-1">{HOSPITAL_INFO.contacts.emergency}</p>
                <p className="text-xs text-rose-600 mt-0.5">Free ambulance pickup in E-City</p>
                <a
                  href={`tel:${HOSPITAL_INFO.contacts.emergencyTel}`}
                  className="inline-block mt-3 text-xs font-bold text-rose-700 underline"
                >
                  Call Emergency Line Now →
                </a>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">OPD & Reception</span>
                <p className="text-xl font-extrabold text-navy-950 mt-1">{HOSPITAL_INFO.contacts.appointments[0]}</p>
                <p className="text-xs text-slate-500 mt-0.5">Also: 96060 48471 / 48473</p>
                <button
                  onClick={() => onOpenAppointment()}
                  className="inline-block mt-3 text-xs font-bold text-caringPink-600 underline"
                >
                  Book Doctor Online →
                </button>
              </div>

            </div>

            {/* Address Details */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-caringPink-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-navy-950">E-City Hospitals Address</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {HOSPITAL_INFO.address.line1}, <br />
                    {HOSPITAL_INFO.address.landmark}, <br />
                    {HOSPITAL_INFO.address.locality}, {HOSPITAL_INFO.address.city}, {HOSPITAL_INFO.address.state} – {HOSPITAL_INFO.address.pincode}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center gap-3">
                <a
                  href={HOSPITAL_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-sm transition-all"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get GPS Driving Directions</span>
                </a>

                <a
                  href={`mailto:${HOSPITAL_INFO.contacts.email}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-navy-900 px-3 py-2"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{HOSPITAL_INFO.contacts.email}</span>
                </a>
              </div>
            </div>

            {/* Quick Inquiry Form */}
            <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm">
              <h4 className="text-sm font-bold text-navy-950 mb-2">Have a Question for Our Desk?</h4>
              {inquirySent ? (
                <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Thank you! Your message has been sent to our hospital coordinator.</span>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-caringPink-500"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      value={inquiryPhone}
                      onChange={(e) => setInquiryPhone(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-caringPink-500"
                    />
                  </div>
                  <textarea
                    rows="2"
                    required
                    placeholder="How can we assist you? (e.g. bed availability, surgery cost, doctor timing)"
                    value={inquiryMsg}
                    onChange={(e) => setInquiryMsg(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-caringPink-500"
                  ></textarea>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-caringPink-600 hover:bg-caringPink-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-sm transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message to Front Desk</span>
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Right Column: FAQs Accordion */}
          <div className="lg:col-span-6 space-y-4">
            
            <div className="space-y-2 mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-caringPink-600">
                Frequently Asked Questions
              </span>
              <h3 className="text-2xl font-extrabold text-navy-950">
                Common Patient Inquiries
              </h3>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 bg-slate-50/60 overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full p-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-navy-950 hover:text-caringPink-600 transition-colors"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-caringPink-600 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="p-4 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Emergency CTA Card */}
            <div className="mt-8 p-6 rounded-3xl bg-gradient-to-br from-rose-900 to-rose-950 text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                  <span>In an emergency, every minute counts</span>
                </div>
                <h4 className="text-xl font-extrabold">24/7 Trauma Team on Standby</h4>
                <p className="text-xs text-rose-200 leading-relaxed">
                  Call our direct line for instant trauma readiness, cardiac resuscitation, and free ambulance dispatch anywhere in Electronic City.
                </p>
                <div className="pt-2">
                  <a
                    href={`tel:${HOSPITAL_INFO.contacts.emergencyTel}`}
                    className="inline-flex items-center gap-2 bg-white text-rose-900 hover:bg-rose-50 font-extrabold px-5 py-3 rounded-xl text-sm shadow-md"
                  >
                    <Phone className="w-4 h-4 text-rose-600" />
                    <span>Call 96060 48472</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
