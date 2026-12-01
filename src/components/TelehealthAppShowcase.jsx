import React, { useState } from 'react';
import { 
  Video, Smartphone, FileText, Lock, ShieldCheck, CheckCircle2, 
  Play, PhoneOff, Mic, MicOff, Camera, Calendar, ArrowRight
} from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

export default function TelehealthAppShowcase({ onBookVideoConsult }) {
  const [demoActive, setDemoActive] = useState(false);
  const [micMuted, setMicMuted] = useState(false);
  const [callDuration, setCallDuration] = useState(45);

  return (
    <section id="telehealth" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Details */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
              <Smartphone className="w-3.5 h-3.5 text-blue-600" />
              <span>Telehealth & Mobile App</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight leading-tight">
              See a Doctor Without Leaving Home.
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              Book video consultations, speak face-to-face with top specialists, receive digital e-prescriptions, and access your lab test reports directly on your phone.
            </p>

            {/* Feature Cards */}
            <div className="space-y-3.5">
              
              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-950">HD Video Consultations</h4>
                  <p className="text-xs text-slate-500">Secure end-to-end encrypted video consults with minimal waiting time.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-caringPink-100 text-caringPink-600 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-950">Instant E-Prescriptions</h4>
                  <p className="text-xs text-slate-500">Digital prescription signed by your doctor sent immediately via WhatsApp & App.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-950">Strict Patient Privacy</h4>
                  <p className="text-xs text-slate-500">Compliant with Indian Telemedicine Practice Guidelines and NABH data norms.</p>
                </div>
              </div>

            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onBookVideoConsult()}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-blue-600/30 transition-all text-sm"
              >
                <Video className="w-4 h-4" />
                <span>Schedule Video Consult Now</span>
              </button>

              <button
                onClick={() => setDemoActive(!demoActive)}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-800 font-semibold px-4 py-3 rounded-xl border border-slate-300 transition-all text-xs"
              >
                <Play className="w-3.5 h-3.5 text-caringPink-600" />
                <span>{demoActive ? 'Hide Interactive Demo' : 'Try Demo Call Simulator'}</span>
              </button>
            </div>

          </div>

          {/* Right Phone Mockup & Interactive Call Preview */}
          <div className="lg:col-span-6 flex justify-center">
            
            {/* Phone Frame */}
            <div className="w-full max-w-[320px] sm:max-w-none sm:w-[350px] bg-navy-950 p-4 rounded-[40px] shadow-2xl border-4 border-slate-800 relative">
              
              {/* Notch */}
              <div className="w-32 h-5 bg-navy-950 rounded-b-xl absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                <div className="w-12 h-1 bg-slate-700 rounded-full"></div>
              </div>

              {/* Screen Area */}
              <div className="w-full h-[580px] bg-white rounded-[32px] overflow-hidden flex flex-col justify-between relative">
                
                {demoActive ? (
                  /* SIMULATOR SCREEN */
                  <div className="w-full h-full bg-slate-900 relative flex flex-col justify-between p-4 text-white">
                    {/* Top Call Info */}
                    <div className="pt-8 flex items-center justify-between text-xs z-10">
                      <div>
                        <p className="font-bold text-sm">Dr. Praveen M P</p>
                        <p className="text-[11px] text-emerald-400">● Live HD Encrypted Call</p>
                      </div>
                      <span className="bg-black/50 px-2 py-1 rounded-md text-[11px] font-mono">
                        00:{callDuration < 10 ? `0${callDuration}` : callDuration}
                      </span>
                    </div>

                    {/* Doctor Video Feed Simulation */}
                    <div className="absolute inset-0">
                      <img 
                        src="/images/stock/video-consult.jpg" 
                        alt="Doctor video consult" 
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/60"></div>
                    </div>

                    {/* Self Video PIP */}
                    <div className="absolute top-16 right-4 w-20 h-28 rounded-xl bg-slate-800 border-2 border-white/30 overflow-hidden shadow-lg z-10 flex items-center justify-center">
                      <span className="text-[10px] text-slate-300">You (Patient)</span>
                    </div>

                    {/* Bottom In-Call Controls */}
                    <div className="z-10 space-y-3">
                      <div className="bg-black/60 backdrop-blur-md rounded-xl p-2.5 text-center text-[11px] text-slate-200">
                        Prescription is being generated by Dr. Praveen...
                      </div>

                      <div className="flex items-center justify-center gap-4">
                        <button
                          onClick={() => setMicMuted(!micMuted)}
                          className={`p-3 rounded-full ${micMuted ? 'bg-amber-500' : 'bg-white/20'} hover:bg-white/30`}
                        >
                          {micMuted ? <MicOff className="w-5 h-5 text-white" /> : <Mic className="w-5 h-5 text-white" />}
                        </button>

                        <button
                          onClick={() => setDemoActive(false)}
                          className="p-3.5 rounded-full bg-rose-600 hover:bg-rose-700 shadow-lg shadow-rose-600/40"
                        >
                          <PhoneOff className="w-6 h-6 text-white" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* DEFAULT APP SCREEN */
                  <div className="w-full h-full bg-slate-50 flex flex-col justify-between">
                    {/* Top App Header */}
                    <div className="bg-navy-900 text-white p-5 pt-8">
                      <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                        <span>9:41 AM</span>
                        <span>5G ▮</span>
                      </div>
                      <p className="text-xs text-caringPink-300 font-semibold">Welcome back,</p>
                      <h3 className="text-base font-bold text-white">Ramesh Kumar 👋</h3>
                    </div>

                    {/* Quick Consultation Banner in App */}
                    <div className="p-4 space-y-3 flex-1 overflow-y-auto">
                      <div className="bg-gradient-to-r from-caringPink-600 to-navy-800 rounded-2xl p-4 text-white shadow-md">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-md">
                          Telehealth
                        </span>
                        <h4 className="font-bold text-sm mt-2">Consult Top Doctor in 10 Min</h4>
                        <p className="text-[11px] text-pink-100 mt-0.5">Video consultation from comfort of home.</p>
                        <button
                          onClick={() => onBookVideoConsult()}
                          className="mt-3 bg-white text-navy-950 font-bold text-xs py-1.5 px-3 rounded-lg shadow-sm"
                        >
                          Book Slot Now →
                        </button>
                      </div>

                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Available Today
                      </h4>

                      <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-sm flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-slate-900">Dr. Soumya Raghu</p>
                          <p className="text-[11px] text-slate-500">Cardiologist · Today 5:00 PM</p>
                        </div>
                        <button
                          onClick={() => onBookVideoConsult()}
                          className="text-xs bg-caringPink-50 text-caringPink-700 font-bold px-2.5 py-1 rounded-lg"
                        >
                          Book
                        </button>
                      </div>

                      <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-sm flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-slate-900">Dr. Manjari</p>
                          <p className="text-[11px] text-slate-500">Gynaecologist · Today 6:30 PM</p>
                        </div>
                        <button
                          onClick={() => onBookVideoConsult()}
                          className="text-xs bg-caringPink-50 text-caringPink-700 font-bold px-2.5 py-1 rounded-lg"
                        >
                          Book
                        </button>
                      </div>

                      <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Prescriptions sent directly to WhatsApp & App.</span>
                      </div>
                    </div>

                    {/* Bottom App Nav */}
                    <div className="bg-white border-t border-slate-200 p-2.5 grid grid-cols-4 text-center text-[10px] text-slate-500">
                      <div className="text-caringPink-600 font-bold">Home</div>
                      <div>Doctors</div>
                      <div>Reports</div>
                      <div>Vaccine</div>
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
