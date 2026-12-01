import React from 'react';
import { 
  Cpu, Eye, Zap, Shield, Sparkles, CheckCircle2, ArrowRight, Activity
} from 'lucide-react';

export default function RoboticSurgeryShowcase({ onBookConsultation }) {
  const benefits = [
    {
      title: "Sub-Millimetre Precision",
      desc: "Robotic arms translate the surgeon's hand gestures into microscopic, tremor-free motions with sub-millimetre accuracy.",
      icon: Cpu
    },
    {
      title: "3D HD 10x Magnification",
      desc: "Stereoscopic high-definition console provides depth perception and clear identification of vital blood vessels and nerves.",
      icon: Eye
    },
    {
      title: "Faster Recovery & Less Pain",
      desc: "Keyhole incisions minimize tissue disruption, significantly reducing post-operative pain, blood loss, and infection risk.",
      icon: Zap
    },
    {
      title: "Next-Day Discharge",
      desc: "Patients recover dramatically quicker, returning to normal work and family routines in days instead of weeks.",
      icon: Shield
    }
  ];

  return (
    <section id="robotic" className="py-20 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white relative overflow-hidden">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#24338c_1px,transparent_1px)] [background-size:24px_24px] opacity-25"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-caringPink-500/20 border border-caringPink-400/30 text-caringPink-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-caringPink-400" />
              <span>Next-Gen Surgical Suite</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Precision of a Robot. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-caringPink-400 via-rose-300 to-purple-300">
                Judgement of a Master Surgeon.
              </span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              Robot-assisted, minimally invasive surgery allows our specialists to operate through tiny, keyhole incisions with 3D high-definition vision and tremor-free articulation — meaning vastly less discomfort, minimal scarring, and getting you home sooner.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {benefits.map((b, idx) => {
                const Icon = b.icon;
                return (
                  <div 
                    key={idx}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-caringPink-600/30 text-caringPink-300 flex items-center justify-center mb-2.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-white mb-1">{b.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{b.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="pt-4 flex items-center gap-4 flex-wrap">
              <button
                onClick={() => onBookConsultation('Robotic Surgery')}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-caringPink-600 to-caringPink-700 hover:from-caringPink-700 hover:to-caringPink-800 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-caringPink-600/30 transition-all"
              >
                <span>Consult a Robotic Surgeon</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Applicable for Hernia, Gallbladder, Gynaec & Prostate</span>
              </div>
            </div>

          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Image Frame */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl">
                <img
                  src="/images/stock/robotic-surgery.jpg"
                  alt="Robotic Surgery Console at E-City Hospitals"
                  className="w-full h-[440px] object-cover hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.target.src = "/images/stock/surgery.jpg";
                  }}
                />
                
                {/* Visual Telemetry Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent"></div>

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-navy-950/80 backdrop-blur-md border border-white/10">
                  <div className="flex items-center justify-between text-xs font-semibold text-caringPink-300 mb-2">
                    <span className="flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      Active 3D Telemetry
                    </span>
                    <span>10x Zoom</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-[11px] text-slate-200">
                    <div className="bg-white/10 rounded-lg p-1.5">
                      <p className="text-[10px] text-slate-400">Precision</p>
                      <p className="font-bold text-white">&lt;0.5 mm</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-1.5">
                      <p className="text-[10px] text-slate-400">Blood Loss</p>
                      <p className="font-bold text-emerald-400">Minimal</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-1.5">
                      <p className="text-[10px] text-slate-400">Hospital Stay</p>
                      <p className="font-bold text-caringPink-300">24-48 Hrs</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
