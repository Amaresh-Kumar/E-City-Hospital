import React, { useState, useEffect } from 'react';
import { 
  X, Calendar, Clock, User, Phone, MapPin, Video, CheckCircle2, 
  MessageSquare, Stethoscope, AlertCircle, Printer, Download, Sparkles
} from 'lucide-react';
import { HOSPITAL_INFO, DEPARTMENTS, DOCTORS } from '../data/hospitalData';
import HospitalLogo from './HospitalLogo';

export default function AppointmentModal({ isOpen, onClose, initialType = 'hospital', initialDoctor = '', initialDepartment = '' }) {
  const [consultType, setConsultType] = useState(initialType);
  const [department, setDepartment] = useState(initialDepartment);
  const [doctor, setDoctor] = useState(initialDoctor);
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('Morning (09:00 AM - 01:00 PM)');
  const [selectedChipTime, setSelectedChipTime] = useState('10:00 AM');
  
  // Patient Details
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [notes, setNotes] = useState('');

  // Status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    if (initialType) setConsultType(initialType);
    if (initialDoctor) setDoctor(initialDoctor);
    if (initialDepartment) setDepartment(initialDepartment);
  }, [initialType, initialDoctor, initialDepartment, isOpen]);

  if (!isOpen) return null;

  // Filter doctors based on selected department
  const filteredDoctors = DOCTORS.filter((d) => {
    if (!department) return true;
    if (department.toLowerCase().includes('cardio') && d.speciality.toLowerCase().includes('cardio')) return true;
    if (department.toLowerCase().includes('ortho') && d.speciality.toLowerCase().includes('ortho')) return true;
    if (department.toLowerCase().includes('obg') && (d.speciality.toLowerCase().includes('obg') || d.speciality.toLowerCase().includes('gynaec'))) return true;
    if (department.toLowerCase().includes('paediatr') && d.speciality.toLowerCase().includes('paediatr')) return true;
    if (department.toLowerCase().includes('neuro') && d.speciality.toLowerCase().includes('neuro')) return true;
    if (department.toLowerCase().includes('medic') && d.speciality.toLowerCase().includes('medic')) return true;
    if (department.toLowerCase().includes('surg') && d.speciality.toLowerCase().includes('surg')) return true;
    return true;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert('Please provide your name and phone number.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const refId = `ECH-${Math.floor(100000 + Math.random() * 900000)}`;
      const bookingData = {
        refId,
        consultType,
        department: department || 'General Medicine & Triage',
        doctor: doctor || 'Consultant On-Duty',
        date,
        timeSlot: `${timeSlot} · ${selectedChipTime}`,
        name,
        phone,
        age: age || 'Not specified',
        gender,
        notes,
        createdTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setConfirmedBooking(bookingData);
      setIsSubmitting(false);
    }, 600);
  };

  const getWhatsAppLink = (booking) => {
    const text = `*New Appointment Request - E-City Hospitals*%0A%0A` +
      `*Booking Ref:* ${booking.refId}%0A` +
      `*Type:* ${booking.consultType === 'video' ? '📹 HD Video Consultation' : '🏥 Hospital OPD Visit'}%0A` +
      `*Patient Name:* ${booking.name}%0A` +
      `*Mobile:* ${booking.phone}%0A` +
      `*Department:* ${booking.department}%0A` +
      `*Doctor:* ${booking.doctor}%0A` +
      `*Preferred Date:* ${booking.date}%0A` +
      `*Time Slot:* ${booking.timeSlot}%0A` +
      (booking.notes ? `*Health Concern:* ${encodeURIComponent(booking.notes)}%0A` : '') +
      `%0APlease confirm my appointment. Thank you!`;
    return `https://wa.me/${HOSPITAL_INFO.contacts.whatsapp}?text=${text}`;
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    setName('');
    setPhone('');
    setNotes('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Header Strip */}
        <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-navy-950 p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-caringPink-600/30 border border-caringPink-400/40 flex items-center justify-center text-caringPink-300">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Book an Appointment</h2>
              <p className="text-xs text-slate-300">Fast confirmation with E-City Hospitals Front Desk</p>
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6">
          {!confirmedBooking ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Consultation Type Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  1. Consultation Format
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setConsultType('hospital')}
                    className={`flex items-center justify-center gap-2.5 p-3.5 rounded-2xl border-2 transition-all font-semibold text-sm ${
                      consultType === 'hospital'
                        ? 'border-caringPink-600 bg-caringPink-50/70 text-caringPink-800 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                    }`}
                  >
                    <Stethoscope className="w-4 h-4 text-caringPink-600" />
                    <span>In-Hospital Visit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setConsultType('video')}
                    className={`flex items-center justify-center gap-2.5 p-3.5 rounded-2xl border-2 transition-all font-semibold text-sm ${
                      consultType === 'video'
                        ? 'border-blue-600 bg-blue-50/70 text-blue-900 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                    }`}
                  >
                    <Video className="w-4 h-4 text-blue-600" />
                    <span>HD Video Consult</span>
                  </button>
                </div>
              </div>

              {/* Department & Doctor Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Department
                  </label>
                  <select
                    value={department}
                    onChange={(e) => {
                      setDepartment(e.target.value);
                      setDoctor('');
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-caringPink-500 text-sm bg-white"
                  >
                    <option value="">Select Department (or Any)</option>
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept.id} value={dept.title}>
                        {dept.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Doctor (Optional)
                  </label>
                  <select
                    value={doctor}
                    onChange={(e) => setDoctor(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-caringPink-500 text-sm bg-white"
                  >
                    <option value="">Any Available Specialist</option>
                    {filteredDoctors.map((doc) => (
                      <option key={doc.id} value={doc.name}>
                        {doc.name} – {doc.speciality.split(' ')[0]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-caringPink-500 text-sm bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Session Window
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-caringPink-500 text-sm bg-white"
                  >
                    <option value="Morning (09:00 AM - 01:00 PM)">Morning (09:00 AM – 01:00 PM)</option>
                    <option value="Afternoon (01:00 PM - 05:00 PM)">Afternoon (01:00 PM – 05:00 PM)</option>
                    <option value="Evening (05:00 PM - 09:00 PM)">Evening (05:00 PM – 09:00 PM)</option>
                  </select>
                </div>
              </div>

              {/* Quick Time Slots Chips */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  Approximate Slot Time
                </label>
                <div className="flex flex-wrap gap-2">
                  {['09:30 AM', '11:00 AM', '01:30 PM', '03:45 PM', '05:30 PM', '07:00 PM'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedChipTime(t)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                        selectedChipTime === t
                          ? 'border-navy-700 bg-navy-900 text-white font-semibold'
                          : 'border-slate-200 text-slate-600 hover:border-slate-300 bg-slate-50'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Patient Information */}
              <div className="border-t border-slate-200 pt-4 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  2. Patient Contact Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Patient Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh Kumar"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-caringPink-500 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Mobile Number (WhatsApp) *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-caringPink-500 text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Age
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 34"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-caringPink-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Gender
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-caringPink-500 text-sm bg-white"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Health Concern / Symptoms (Optional)
                  </label>
                  <textarea
                    rows="2"
                    placeholder="Briefly describe your symptoms or reason for visit..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-caringPink-500 text-sm"
                  ></textarea>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-sm font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-caringPink-600 to-caringPink-700 hover:from-caringPink-700 hover:to-caringPink-800 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-caringPink-600/30 transition-all text-sm disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Generating Appointment Pass...</span>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" />
                      <span>Confirm & Generate Pass</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          ) : (
            /* Digital Confirmation Pass / Ticket */
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
              
              <div className="text-center space-y-1">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mb-2">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-navy-950">Appointment Requested!</h3>
                <p className="text-sm text-slate-600">
                  Your slot request has been sent to the front desk at E-City Hospitals.
                </p>
              </div>

              {/* Ticket Card */}
              <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-navy-900 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl tracking-wider uppercase">
                  {confirmedBooking.refId}
                </div>

                <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                  <HospitalLogo className="w-10 h-10" showText={false} />
                  <div>
                    <h4 className="font-bold text-navy-950 text-sm">E-City Hospitals, Bengaluru</h4>
                    <p className="text-xs text-slate-500">Doddathoguru, Electronic City Phase 1</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 text-xs">
                  <div>
                    <p className="text-slate-400 font-medium">Patient</p>
                    <p className="font-bold text-slate-800 text-sm">{confirmedBooking.name}</p>
                    <p className="text-slate-500">{confirmedBooking.phone}</p>
                  </div>

                  <div>
                    <p className="text-slate-400 font-medium">Consultation Type</p>
                    <p className="font-bold text-caringPink-600 text-sm capitalize">
                      {confirmedBooking.consultType === 'video' ? '📹 HD Video Consult' : '🏥 Hospital OPD Visit'}
                    </p>
                  </div>

                  <div>
                    <p className="text-slate-400 font-medium">Department</p>
                    <p className="font-semibold text-slate-800">{confirmedBooking.department}</p>
                  </div>

                  <div>
                    <p className="text-slate-400 font-medium">Doctor</p>
                    <p className="font-semibold text-slate-800">{confirmedBooking.doctor}</p>
                  </div>

                  <div>
                    <p className="text-slate-400 font-medium">Date</p>
                    <p className="font-semibold text-slate-800">{confirmedBooking.date}</p>
                  </div>

                  <div>
                    <p className="text-slate-400 font-medium">Slot Time</p>
                    <p className="font-semibold text-slate-800">{confirmedBooking.timeSlot}</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-3 border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    Our reception desk will call you or confirm on WhatsApp within 10 minutes.
                  </span>
                </div>
              </div>

              {/* Action Buttons on Pass */}
              <div className="space-y-3">
                <a
                  href={getWhatsAppLink(confirmedBooking)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-600/30 transition-all text-sm"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>Confirm Instantly via WhatsApp Desk</span>
                </a>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => window.print()}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Appointment Pass</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold"
                  >
                    <span>Book Another Slot</span>
                  </button>
                </div>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
