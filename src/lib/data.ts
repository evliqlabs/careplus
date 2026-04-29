export const siteConfig = {
  name: "CarePlus Medical Centre",
  tagline: "Medical Centre · Kandy",
  phone: "+94 81 223 4567",
  emergency: "+94 75 730 3821",
  whatsapp: "+94 75 730 3821",
  whatsappLink:
    "https://wa.me/94757303821?text=Hello%20CarePlus%2C%20I%27d%20like%20to%20book%20an%20appointment.",
  email: "appointments@careplusk.lk",
  address: "45/A, Peradeniya Road, Kandy 20000",
  fullAddress:
    "45/A, Peradeniya Road, Kandy 20000, Central Province, Sri Lanka",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31660.18!2d80.6350!3d7.2906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae366266498acd3%3A0x411a3818a1e03c35!2sKandy%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1714220000000!5m2!1sen!2slk",
  mapsLink: "https://maps.google.com/?q=Kandy,Sri+Lanka",
  hours: {
    weekday: "Mon-Fri: 7:00 AM - 9:00 PM",
    weekend: "Sat-Sun & Poya Days: 8:00 AM - 5:00 PM",
    emergency: "Emergency Ward: Open 24 Hours",
  },
};

export interface Service {
  title: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
}

export const services: Service[] = [
  {
    title: "General Medicine",
    description:
      "Primary care for all ages — diabetes, hypertension, dengue, fever management, and preventive screening by SLMC-registered physicians.",
    icon: "activity",
    color: "#087b77",
    bgColor: "#effefb",
  },
  {
    title: "Dental Care",
    description:
      "Scaling, fillings, root canals, extractions, orthodontic braces, and cosmetic dentistry with modern dental chairs.",
    icon: "smile",
    color: "#d94040",
    bgColor: "#fff0f0",
  },
  {
    title: "Paediatrics",
    description:
      "Child healthcare from newborns — EPI vaccinations, growth monitoring, school medicals. Dedicated paediatric ward.",
    icon: "baby",
    color: "#2a9e6e",
    bgColor: "#e6f7ef",
  },
  {
    title: "Cardiology",
    description:
      "ECG, 2D Echo, Holter monitoring, stress tests, and specialist cardiac consultations. Early detection saves lives.",
    icon: "heart-pulse",
    color: "#1e5c8e",
    bgColor: "#eff6ff",
  },
  {
    title: "Diagnostics & Lab",
    description:
      "On-site lab with X-ray, ultrasound, rapid dengue NS1, COVID-19, typhoid, FBC, lipid profiles and full blood panels.",
    icon: "microscope",
    color: "#c8922a",
    bgColor: "#fdf8ed",
  },
  {
    title: "Gynaecology & OB",
    description:
      "Antenatal care, family planning, Pap smears, obstetric ultrasound, and comprehensive women's health services.",
    icon: "shield-check",
    color: "#7c3aed",
    bgColor: "#f3e8ff",
  },
  {
    title: "Neurology",
    description:
      "Migraines, epilepsy, stroke rehab, neuropathy. EEG available on-site with referral to Teaching Hospital Kandy.",
    icon: "brain",
    color: "#087b77",
    bgColor: "#effefb",
  },
  {
    title: "Emergency Care",
    description:
      "24/7 emergency with trained trauma team. Rapid triage, IV fluids, wound care, fracture management, and ambulance.",
    icon: "siren",
    color: "#d94040",
    bgColor: "#fff0f0",
  },
];

export interface Doctor {
  name: string;
  specialty: string;
  qualifications: string;
  experience: string;
  hospital: string;
  image: string;
  rating: string;
  reviews: number;
  availableToday: boolean;
  nextSlot: string;
}

export const doctors: Doctor[] = [
  {
    name: "Dr. Thilak Jayasinghe",
    specialty: "General Medicine",
    qualifications: "MBBS (Colombo), MD",
    experience: "16 years",
    hospital: "Teaching Hospital Kandy",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80&fit=crop&crop=face",
    rating: "4.9",
    reviews: 284,
    availableToday: true,
    nextSlot: "Today, 2:30 PM",
  },
  {
    name: "Dr. Priya Weerasinghe",
    specialty: "Paediatrics",
    qualifications: "MBBS, DCH (Colombo)",
    experience: "11 years",
    hospital: "Lady Ridgeway Hospital",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80&fit=crop&crop=face",
    rating: "4.9",
    reviews: 218,
    availableToday: true,
    nextSlot: "Today, 3:00 PM",
  },
  {
    name: "Dr. Ruwan Bandara",
    specialty: "Cardiology",
    qualifications: "MBBS, MD (Cardiology)",
    experience: "20 years",
    hospital: "National Hospital Colombo",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80&fit=crop&crop=face",
    rating: "5.0",
    reviews: 372,
    availableToday: true,
    nextSlot: "Today, 4:15 PM",
  },
  {
    name: "Dr. Kamani Perera",
    specialty: "Gynaecology & OB",
    qualifications: "MBBS, MRCOG (UK)",
    experience: "14 years",
    hospital: "De Soysa Maternity Hospital",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80&fit=crop&crop=face",
    rating: "4.8",
    reviews: 191,
    availableToday: false,
    nextSlot: "Tomorrow, 9:00 AM",
  },
  {
    name: "Dr. Ashan Fernando",
    specialty: "Neurology",
    qualifications: "MBBS, MD (Neuro)",
    experience: "12 years",
    hospital: "Teaching Hospital Kandy",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80&fit=crop&crop=face",
    rating: "4.8",
    reviews: 156,
    availableToday: true,
    nextSlot: "Today, 5:00 PM",
  },
  {
    name: "Dr. Nadeesha Silva",
    specialty: "Dental Care",
    qualifications: "BDS (Peradeniya)",
    experience: "9 years",
    hospital: "Dental Teaching Hospital",
    image:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&q=80&fit=crop&crop=face",
    rating: "4.9",
    reviews: 203,
    availableToday: false,
    nextSlot: "Tomorrow, 10:00 AM",
  },
];

export interface Testimonial {
  name: string;
  location: string;
  text: string;
  image: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Nimal Karunaratne",
    location: "Kandy, Patient since 2021",
    text: "Dr. Jayasinghe explained everything clearly in Sinhala. Very professional, affordable, and the clinic is spotlessly clean. Best private clinic in Kandy without a doubt.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80&fit=crop&crop=face",
    rating: 5,
  },
  {
    name: "Sandya Rathnayake",
    location: "Matale, Mother of patient",
    text: "Booked via WhatsApp and was seen within an hour. Dr. Weerasinghe is wonderful with children — my son no longer fears going to the doctor. Highly recommend for families.",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=80&q=80&fit=crop&crop=face",
    rating: 5,
  },
  {
    name: "Rohan Fernando",
    location: "Nuwara Eliya, Cardiac patient",
    text: "Travelled from Nuwara Eliya for my cardiac check. Dr. Bandara's diagnosis was spot on. The whole experience was seamless and the staff were incredibly caring throughout.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80&fit=crop&crop=face",
    rating: 5,
  },
  {
    name: "Lakshmi Devi",
    location: "Kandy, Regular patient",
    text: "Tamil-speaking staff made me feel very welcome. Dr. Perera's antenatal care was outstanding. Clean facilities, short wait times, and genuinely caring doctors.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&q=80&fit=crop&crop=face",
    rating: 5,
  },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: "What are your opening hours?",
    answer:
      "Mon-Fri 7 AM-9 PM, Sat-Sun & Poya Days 8 AM-5 PM. Emergency ward open 24 hours, every day including public holidays.",
  },
  {
    question: "Do you accept insurance?",
    answer:
      "Yes — we accept Arogya, Ceylinco Health, AIA, Union Assurance, and all major Sri Lankan insurance schemes. Government Agrahara scheme also accepted.",
  },
  {
    question: "How do I book an appointment?",
    answer:
      "Book online via this website, WhatsApp us at +94 75 730 3821, or call +94 81 223 4567. Same-day slots are often available for walk-in patients.",
  },
  {
    question: "What should I bring to my first visit?",
    answer:
      "Please bring your National ID card, insurance card (if applicable), list of current medications, and any previous lab reports or prescriptions.",
  },
  {
    question: "Is telemedicine available?",
    answer:
      "Yes. Video consultations are available for non-emergency cases via WhatsApp. Book by messaging +94 75 730 3821 and our team will schedule your session.",
  },
  {
    question: "Do you serve patients in Sinhala and Tamil?",
    answer:
      "Absolutely. Our entire staff is trilingual — Sinhala, Tamil, and English — ensuring clear communication for every patient across the Central Province.",
  },
];

export const trustItems = [
  { label: "SLMC Registered", icon: "shield-check" },
  { label: "Open 7 Days · 7AM-9PM", icon: "clock" },
  { label: "Ambulance Service", icon: "ambulance" },
  { label: "Arogya & Insurance", icon: "credit-card" },
  { label: "Sinhala · Tamil · English", icon: "languages" },
];

export const stats = [
  { value: "20+", label: "Specialists" },
  { value: "35k+", label: "Patients Served" },
  { value: "98%", label: "Satisfaction" },
  { value: "24/7", label: "Emergency Care" },
];

export const dashboardStats = [
  {
    label: "Total Patients",
    value: "2,847",
    change: "+12.5%",
    trend: "up" as const,
  },
  {
    label: "Appointments Today",
    value: "24",
    change: "+3",
    trend: "up" as const,
  },
  {
    label: "Active Cases",
    value: "156",
    change: "-2.3%",
    trend: "down" as const,
  },
  {
    label: "Satisfaction Score",
    value: "98%",
    change: "+1.2%",
    trend: "up" as const,
  },
];

export const dashboardAppointments = [
  { name: "Sunil Perera", time: "09:00 AM", type: "Check-up", status: "completed" },
  { name: "Kamala Fernando", time: "10:30 AM", type: "Consultation", status: "completed" },
  { name: "Ranjith Silva", time: "11:45 AM", type: "Follow-up", status: "upcoming" },
  { name: "Nirosha Bandara", time: "02:00 PM", type: "Treatment", status: "upcoming" },
  { name: "Thilini Jayawardena", time: "03:30 PM", type: "Check-up", status: "upcoming" },
];

export const dashboardPatients = [
  { name: "Sunil Perera", age: 45, visit: "2 days ago", condition: "Hypertension" },
  { name: "Kamala Fernando", age: 32, visit: "1 week ago", condition: "Diabetes Type II" },
  { name: "Ranjith Silva", age: 58, visit: "3 days ago", condition: "Arthritis" },
  { name: "Nirosha Bandara", age: 28, visit: "5 days ago", condition: "Asthma" },
];
