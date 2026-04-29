import EmergencyStrip from "@/components/EmergencyStrip";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Doctors from "@/components/Doctors";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import AppointmentForm from "@/components/AppointmentForm";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <EmergencyStrip />
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <Doctors />
      <Testimonials />
      <FAQ />
      <AppointmentForm />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
