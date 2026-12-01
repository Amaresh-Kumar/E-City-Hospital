import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CentresOfExcellence from './components/CentresOfExcellence';
import HospitalGallery from './components/HospitalGallery';
import RoboticSurgeryShowcase from './components/RoboticSurgeryShowcase';
import DoctorsDirectory from './components/DoctorsDirectory';
import HealthPackagesSection from './components/HealthPackagesSection';
import TelehealthAppShowcase from './components/TelehealthAppShowcase';
import VaccinationTracker from './components/VaccinationTracker';
import InsuranceTpaSection from './components/InsuranceTpaSection';
import PatientReviews from './components/PatientReviews';
import LocationContactSection from './components/LocationContactSection';
import Footer from './components/Footer';
import AppointmentModal from './components/AppointmentModal';

export default function App() {
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [appointmentType, setAppointmentType] = useState('hospital');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [activeSection, setActiveSection] = useState('home');

  // Trigger appointment modal with customization
  const handleOpenAppointment = (type = 'hospital', doctorName = '', dept = '') => {
    setAppointmentType(type);
    setSelectedDoctor(doctorName);
    setSelectedDepartment(dept);
    setIsAppointmentOpen(true);
  };

  const handleOpenVideoConsult = (doctorName = '', dept = '') => {
    handleOpenAppointment('video', doctorName, dept);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-caringPink-100 selection:text-caringPink-800">
      
      {/* Navigation Header */}
      <Navbar
        onOpenAppointment={() => handleOpenAppointment('hospital')}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          onOpenAppointment={handleOpenAppointment}
          onOpenVideoConsult={handleOpenVideoConsult}
        />

        {/* Centres of Excellence & Departments */}
        <CentresOfExcellence
          onBookDepartment={(dept) => handleOpenAppointment('hospital', '', dept)}
        />

        {/* Real Hospital Facilities & Visual Tour */}
        <HospitalGallery />

        {/* Robotic Surgery Showcase */}
        <RoboticSurgeryShowcase
          onBookConsultation={(dept) => handleOpenAppointment('hospital', '', dept)}
        />

        {/* Doctors Directory with Real Portraits */}
        <DoctorsDirectory
          onBookDoctor={(docName, dept) => handleOpenAppointment('hospital', docName, dept)}
          onVideoConsultDoctor={(docName, dept) => handleOpenAppointment('video', docName, dept)}
        />

        {/* Health Packages & Diagnostic Lab */}
        <HealthPackagesSection
          onBookPackage={(pkgName) => handleOpenAppointment('hospital', '', `Health Package: ${pkgName}`)}
        />

        {/* Telehealth Video Consultation Showcase & Simulator */}
        <TelehealthAppShowcase
          onBookVideoConsult={() => handleOpenAppointment('video')}
        />

        {/* Child Immunization Schedule (IAP) */}
        <VaccinationTracker
          onBookVaccination={(ageMilestone) => handleOpenAppointment('hospital', 'Dr. Nanda Kishore (Paediatrician)', `Child Vaccination (${ageMilestone})`)}
        />

        {/* Cashless Insurance, TPAs & Surgery EMI */}
        <InsuranceTpaSection />

        {/* Patient Reviews & Google Ratings */}
        <PatientReviews />

        {/* Location, Contact & Emergency */}
        <LocationContactSection
          onOpenAppointment={() => handleOpenAppointment('hospital')}
        />
      </main>

      {/* Footer & Floating CTAs */}
      <Footer
        onOpenAppointment={() => handleOpenAppointment('hospital')}
      />

      {/* Interactive Booking Modal */}
      <AppointmentModal
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
        initialType={appointmentType}
        initialDoctor={selectedDoctor}
        initialDepartment={selectedDepartment}
      />

    </div>
  );
}
