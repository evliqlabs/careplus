"use client";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Bell,
  Settings,
  ArrowLeft,
  Calendar,
  Users,
  Activity,
  Heart,
  TrendingUp,
  TrendingDown,
  Clock,
  CalendarPlus,
  UserPlus,
  FileText,
  ClipboardList,
  Phone,
  Mail,
  MapPin,
  X,
  Check,
  Trash2,
  Edit3,
  Save,
  AlertCircle,
  Eye,
  Inbox,
} from "lucide-react";
import { siteConfig } from "@/lib/data";

// =================== TYPES ===================
interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
  phone: string;
  email: string;
  visit: string;
  notes: string;
  createdAt: string;
}

interface Appointment {
  id: string;
  name: string;
  time: string;
  type: "Check-up" | "Consultation" | "Follow-up" | "Treatment" | "Emergency";
  status: "upcoming" | "completed" | "cancelled" | "in-progress";
  phone: string;
  notes: string;
  createdAt: string;
}

interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

// =================== LOCAL STORAGE ===================
const LS_PATIENTS = "careplus_patients";
const LS_APPOINTMENTS = "careplus_appointments";

function load<T>(key: string, fallback: T[]): T[] {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, data: T[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
}

// =================== SEED DATA ===================
const seedPatients: Patient[] = [
  { id: "p1", name: "Sunil Perera", age: 45, condition: "Hypertension", phone: "+94 77 123 4567", email: "sunil@example.lk", visit: "2 days ago", notes: "On medication. BP stable.", createdAt: new Date().toISOString() },
  { id: "p2", name: "Kamala Fernando", age: 32, condition: "Diabetes Type II", phone: "+94 76 234 5678", email: "kamala@example.lk", visit: "1 week ago", notes: "Diet controlled. HbA1c review due.", createdAt: new Date().toISOString() },
  { id: "p3", name: "Ranjith Silva", age: 58, condition: "Arthritis", phone: "+94 71 345 6789", email: "ranjith@example.lk", visit: "3 days ago", notes: "Physiotherapy recommended.", createdAt: new Date().toISOString() },
  { id: "p4", name: "Nirosha Bandara", age: 28, condition: "Asthma", phone: "+94 75 456 7890", email: "nirosha@example.lk", visit: "5 days ago", notes: "Inhaler prescribed. Follow-up in 2 weeks.", createdAt: new Date().toISOString() },
  { id: "p5", name: "Thilini Jayawardena", age: 41, condition: "Thyroid Disorder", phone: "+94 77 567 8901", email: "thilini@example.lk", visit: "1 day ago", notes: "TSH levels normal. Continue medication.", createdAt: new Date().toISOString() },
  { id: "p6", name: "Amal Rajapakse", age: 63, condition: "Heart Disease", phone: "+94 76 678 9012", email: "amal@example.lk", visit: "4 days ago", notes: "Cardiac review. ECG scheduled.", createdAt: new Date().toISOString() },
];

const seedAppointments: Appointment[] = [
  { id: "a1", name: "Sunil Perera", time: "09:00 AM", type: "Check-up", status: "completed", phone: "+94 77 123 4567", notes: "Routine BP check", createdAt: new Date().toISOString() },
  { id: "a2", name: "Kamala Fernando", time: "10:30 AM", type: "Consultation", status: "completed", phone: "+94 76 234 5678", notes: "Diabetes review", createdAt: new Date().toISOString() },
  { id: "a3", name: "Ranjith Silva", time: "11:45 AM", type: "Follow-up", status: "upcoming", phone: "+94 71 345 6789", notes: "Arthritis pain assessment", createdAt: new Date().toISOString() },
  { id: "a4", name: "Nirosha Bandara", time: "02:00 PM", type: "Treatment", status: "upcoming", phone: "+94 75 456 7890", notes: "Nebulization session", createdAt: new Date().toISOString() },
  { id: "a5", name: "Thilini Jayawardena", time: "03:30 PM", type: "Check-up", status: "upcoming", phone: "+94 77 567 8901", notes: "Thyroid function test review", createdAt: new Date().toISOString() },
  { id: "a6", name: "Amal Rajapakse", time: "04:15 PM", type: "Consultation", status: "upcoming", phone: "+94 76 678 9012", notes: "Cardiology consultation", createdAt: new Date().toISOString() },
];

// =================== HELPERS ===================
function genId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function timeToMinutes(time: string) {
  const clean = time.trim().toUpperCase();
  const match = clean.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/);
  if (!match) return 0;
  let h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  const ampm = match[3];
  if (ampm === "PM" && h !== 12) h += 12;
  if (ampm === "AM" && h === 12) h = 0;
  return h * 60 + m;
}

const statIcons = [Users, Calendar, Activity, Heart];

export default function DashboardPage() {
  // ---- State ----
  const [patients, setPatients] = useState<Patient[]>(seedPatients);
  const [appointments, setAppointments] = useState<Appointment[]>(seedAppointments);
  const [activeTab, setActiveTab] = useState<"appointments" | "patients" | "analytics">("appointments");
  const [searchQuery, setSearchQuery] = useState("");
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Modals
  const [patientModal, setPatientModal] = useState<"add" | "edit" | "view" | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [apptModal, setApptModal] = useState<"add" | "edit" | null>(null);
  const [selectedAppt, setSelectedAppt] = useState<Appointment | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{type: "patient" | "appointment"; id: string} | null>(null);

  // Forms
  const [patientForm, setPatientForm] = useState<Partial<Patient>>({});
  const [apptForm, setApptForm] = useState<Partial<Appointment>>({});
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Load data
  useEffect(() => {
    const ps = load<Patient>(LS_PATIENTS, []);
    const as = load<Appointment>(LS_APPOINTMENTS, []);
    if (ps.length) setPatients(ps);
    if (as.length) setAppointments(as);
  }, []);

  // Save data
  useEffect(() => { if (patients.length) save(LS_PATIENTS, patients); }, [patients]);
  useEffect(() => { if (appointments.length) save(LS_APPOINTMENTS, appointments); }, [appointments]);

  // ---- Toast ----
  function addToast(message: string, type: Toast["type"] = "info") {
    const id = genId();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }

  // ---- Search ----
  const filteredPatients = useMemo(() => {
    if (!searchQuery.trim()) return patients;
    const q = searchQuery.toLowerCase();
    return patients.filter(p => p.name.toLowerCase().includes(q) || p.condition.toLowerCase().includes(q) || p.phone.includes(q));
  }, [patients, searchQuery]);

  const filteredAppointments = useMemo(() => {
    if (!searchQuery.trim()) return appointments;
    const q = searchQuery.toLowerCase();
    return appointments.filter(a => a.name.toLowerCase().includes(q) || a.type.toLowerCase().includes(q) || a.status.toLowerCase().includes(q));
  }, [appointments, searchQuery]);

  // ---- Stats ----
  const stats = useMemo(() => {
    const totalPatients = patients.length;
    const todayAppts = appointments.filter(a => a.status !== "cancelled").length;
    const activeCases = patients.filter(p => !["Recovered", "Discharged", "Healthy"].includes(p.condition)).length;
    const completed = appointments.filter(a => a.status === "completed").length;
    const satisfaction = totalPatients ? Math.round((completed / (appointments.length || 1)) * 98) : 98;
    return [
      { label: "Total Patients", value: totalPatients.toLocaleString(), change: `+${Math.max(1, Math.floor(totalPatients * 0.05))}`, trend: "up" as const },
      { label: "Appointments Today", value: todayAppts.toString(), change: `+${appointments.filter(a => a.status === "upcoming").length}`, trend: "up" as const },
      { label: "Active Cases", value: activeCases.toString(), change: `-${Math.max(0, Math.floor(activeCases * 0.02))}`, trend: activeCases > 5 ? "down" as const : "up" as const },
      { label: "Satisfaction Score", value: `${satisfaction}%`, change: "+1.2%", trend: "up" as const },
    ];
  }, [patients, appointments]);

  // ---- Patient CRUD ----
  function openPatientModal(mode: "add" | "edit" | "view", patient?: Patient) {
    setPatientModal(mode);
    if (patient) {
      setSelectedPatient(patient);
      setPatientForm({ ...patient });
    } else {
      setSelectedPatient(null);
      setPatientForm({ name: "", age: 0, condition: "", phone: "", email: "", visit: "Today", notes: "" });
    }
    setFormErrors({});
  }

  function validatePatientForm(): boolean {
    const errors: Record<string, string> = {};
    if (!patientForm.name?.trim()) errors.name = "Name is required";
    if (!patientForm.age || patientForm.age < 1 || patientForm.age > 120) errors.age = "Valid age required (1-120)";
    if (!patientForm.condition?.trim()) errors.condition = "Condition is required";
    if (!patientForm.phone?.trim()) errors.phone = "Phone is required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function savePatient() {
    if (!validatePatientForm()) return;
    const now = new Date().toISOString();
    if (patientModal === "edit" && selectedPatient) {
      setPatients(prev => prev.map(p => p.id === selectedPatient.id ? { ...p, ...patientForm, id: p.id, createdAt: p.createdAt } as Patient : p));
      addToast("Patient updated successfully", "success");
    } else {
      const newPatient: Patient = {
        id: genId(),
        name: patientForm.name!,
        age: patientForm.age!,
        condition: patientForm.condition!,
        phone: patientForm.phone!,
        email: patientForm.email || "",
        visit: patientForm.visit || "Today",
        notes: patientForm.notes || "",
        createdAt: now,
      };
      setPatients(prev => [newPatient, ...prev]);
      addToast("Patient added successfully", "success");
    }
    setPatientModal(null);
  }

  function deletePatient(id: string) {
    const name = patients.find(p => p.id === id)?.name;
    setPatients(prev => prev.filter(p => p.id !== id));
    setAppointments(prev => prev.filter(a => a.name !== name));
    addToast("Patient deleted", "info");
    setDeleteConfirm(null);
  }

  // ---- Appointment CRUD ----
  function openApptModal(mode: "add" | "edit", appt?: Appointment) {
    setApptModal(mode);
    if (appt) {
      setSelectedAppt(appt);
      setApptForm({ ...appt });
    } else {
      setSelectedAppt(null);
      setApptForm({ name: "", time: "", type: "Check-up", status: "upcoming", phone: "", notes: "" });
    }
    setFormErrors({});
  }

  function validateApptForm(): boolean {
    const errors: Record<string, string> = {};
    if (!apptForm.name?.trim()) errors.name = "Patient name is required";
    if (!apptForm.time?.trim()) errors.time = "Time is required";
    if (!apptForm.type) errors.type = "Type is required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function saveAppointment() {
    if (!validateApptForm()) return;
    const now = new Date().toISOString();
    if (apptModal === "edit" && selectedAppt) {
      setAppointments(prev => prev.map(a => a.id === selectedAppt.id ? { ...a, ...apptForm, id: a.id, createdAt: a.createdAt } as Appointment : a));
      addToast("Appointment updated", "success");
    } else {
      const newAppt: Appointment = {
        id: genId(),
        name: apptForm.name!,
        time: apptForm.time!,
        type: apptForm.type as Appointment["type"],
        status: (apptForm.status as Appointment["status"]) || "upcoming",
        phone: apptForm.phone || "",
        notes: apptForm.notes || "",
        createdAt: now,
      };
      setAppointments(prev => [...prev, newAppt].sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time)));
      addToast("Appointment scheduled", "success");
    }
    setApptModal(null);
  }

  function deleteAppointment(id: string) {
    setAppointments(prev => prev.filter(a => a.id !== id));
    addToast("Appointment deleted", "info");
    setDeleteConfirm(null);
  }

  function toggleApptStatus(id: string) {
    setAppointments(prev => prev.map(a => {
      if (a.id !== id) return a;
      const next = a.status === "upcoming" ? "completed" : a.status === "completed" ? "cancelled" : "upcoming";
      return { ...a, status: next };
    }));
  }

  // ---- Analytics ----
  const ageDist = useMemo(() => {
    const bins = [
      { range: "0-18 years", min: 0, max: 18 },
      { range: "19-35 years", min: 19, max: 35 },
      { range: "36-50 years", min: 36, max: 50 },
      { range: "51+ years", min: 51, max: 999 },
    ];
    const counts = bins.map(b => ({
      range: b.range,
      count: patients.filter(p => p.age >= b.min && p.age <= b.max).length,
    }));
    const total = counts.reduce((s, c) => s + c.count, 0) || 1;
    return counts.map(c => ({ ...c, pct: Math.round((c.count / total) * 100) }));
  }, [patients]);

  const apptTypes = useMemo(() => {
    const types = ["Check-up", "Consultation", "Follow-up", "Treatment", "Emergency"] as const;
    const counts = types.map(t => ({
      type: t,
      count: appointments.filter(a => a.type === t).length,
    }));
    const total = counts.reduce((s, c) => s + c.count, 0) || 1;
    const colors = ["#087b77", "#2a9e6e", "#f59e0b", "#d94040", "#7c3aed"];
    return counts.map((c, i) => ({ ...c, pct: Math.round((c.count / total) * 100), color: colors[i] }));
  }, [appointments]);

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Toasts */}
      <div className="fixed right-4 top-20 z-50 flex flex-col gap-2">
        {toasts.map(t => (
          <div key={t.id} className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium shadow-lg transition-all ${t.type === "success" ? "bg-green-50 text-green-700 border border-green-200" : t.type === "error" ? "bg-red-50 text-red-700 border border-red-200" : "bg-white text-stone-700 border border-stone-200"}`}>
            {t.type === "success" ? <Check className="h-4 w-4" /> : t.type === "error" ? <AlertCircle className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
            {t.message}
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/60 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-teal-700 to-ocean-600">
              <Plus className="h-4 w-4 text-white" strokeWidth={3} />
            </div>
            <div>
              <span className="font-[family-name:var(--font-display)] text-base font-semibold">CarePlus</span>
              <span className="block text-[10px] text-stone-400">Medical Dashboard</span>
            </div>
          </div>

          <div className="relative hidden w-72 sm:block">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search patients, appointments..."
              className="w-full rounded-lg border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-teal-500 focus:bg-white"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 transition hover:bg-stone-50">
              <Bell className="h-4 w-4 text-stone-600" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 transition hover:bg-stone-50">
              <Settings className="h-4 w-4 text-stone-600" />
            </button>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-700">DR</div>
            <Link href="/" className="flex items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-2 text-xs font-medium transition hover:bg-stone-50">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Public Site</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Mobile Search */}
        <div className="relative mb-4 sm:hidden">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search patients, appointments..."
            className="w-full rounded-lg border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-teal-500 focus:bg-white"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Stats Grid */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = statIcons[i];
            return (
              <div key={stat.label} className="rounded-xl border border-stone-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${stat.trend === "up" ? "border-green-200 bg-green-50 text-green-700" : "border-red-200 bg-red-50 text-red-600"}`}>
                    <span className="inline-flex items-center gap-0.5">
                      {stat.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {stat.change}
                    </span>
                  </span>
                </div>
                <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-stone-900">{stat.value}</div>
                <div className="text-xs text-stone-400">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="mb-5 flex gap-1 rounded-lg bg-stone-100 p-1 w-full sm:w-fit">
          {(["appointments", "patients", "analytics"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-md px-4 py-2 text-sm font-medium capitalize transition ${activeTab === tab ? "bg-white text-stone-900 shadow-sm" : "text-stone-500 hover:text-stone-700"}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Appointments Tab */}
        {activeTab === "appointments" && (
          <div className="grid gap-4 lg:grid-cols-5">
            <div className="rounded-xl border border-stone-100 bg-white shadow-sm lg:col-span-3">
              <div className="p-5">
                <div className="mb-1 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-teal-700" />
                    <span className="font-[family-name:var(--font-display)] font-semibold">Today&apos;s Appointments</span>
                  </div>
                  <button onClick={() => openApptModal("add")} className="flex items-center gap-1 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-teal-800">
                    <Plus className="h-3.5 w-3.5" /> New
                  </button>
                </div>
                <p className="mb-4 text-xs text-stone-400">{filteredAppointments.length} appointments scheduled for today</p>
                <div className="space-y-2">
                  {filteredAppointments.map((appt) => (
                    <div key={appt.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border border-stone-100 px-4 py-3 transition hover:bg-stone-50 gap-2 sm:gap-0">
                      <div className="flex items-center gap-3">
                        <button onClick={() => toggleApptStatus(appt.id)} className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-700 transition hover:bg-teal-100">
                          {appt.status === "completed" ? <Check className="h-4 w-4" /> : appt.name.split(" ").map((n) => n[0]).join("")}
                        </button>
                        <div>
                          <p className="text-sm font-medium">{appt.name}</p>
                          <p className="flex items-center gap-1 text-[11px] text-stone-400"><Clock className="h-3 w-3" />{appt.time} · {appt.type}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 self-end sm:self-auto">
                        <span onClick={() => toggleApptStatus(appt.id)} className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${appt.status === "completed" ? "border-green-200 bg-green-50 text-green-700" : appt.status === "cancelled" ? "border-red-200 bg-red-50 text-red-700" : "border-blue-200 bg-blue-50 text-blue-700"}`}>
                          {appt.status}
                        </span>
                        <button onClick={() => openApptModal("edit", appt)} className="rounded-lg p-1 text-stone-400 transition hover:bg-stone-100 hover:text-stone-600"><Edit3 className="h-3.5 w-3.5" /></button>
                        <button onClick={() => setDeleteConfirm({ type: "appointment", id: appt.id })} className="rounded-lg p-1 text-stone-400 transition hover:bg-red-50 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                    </div>
                  ))}
                  {filteredAppointments.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-12 text-stone-400"><Inbox className="h-8 w-8 mb-2" /><p className="text-sm">No appointments found</p>{searchQuery && <p className="text-xs">Try a different search term</p>}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-xl border border-stone-100 bg-white shadow-sm lg:col-span-2">
              <div className="p-5">
                <p className="mb-1 font-[family-name:var(--font-display)] font-semibold">Quick Actions</p>
                <p className="mb-4 text-xs text-stone-400">Common tasks</p>
                <div className="space-y-2">
                  {[
                    { Icon: CalendarPlus, label: "Schedule Appointment", action: () => openApptModal("add") },
                    { Icon: UserPlus, label: "Add New Patient", action: () => openPatientModal("add") },
                    { Icon: FileText, label: "View Reports", action: () => addToast("Reports module coming soon", "info") },
                    { Icon: ClipboardList, label: "Health Records", action: () => addToast("Records module coming soon", "info") },
                  ].map(({ Icon, label, action }) => (
                    <button key={label} onClick={action} className="flex w-full items-center gap-3 rounded-lg border border-stone-100 px-4 py-3 text-left text-sm transition hover:bg-stone-50">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-teal-50 text-teal-700"><Icon className="h-3.5 w-3.5" /></div>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Patients Tab */}
        {activeTab === "patients" && (
          <div className="rounded-xl border border-stone-100 bg-white shadow-sm">
            <div className="p-5">
              <div className="mb-1 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-teal-700" />
                  <span className="font-[family-name:var(--font-display)] font-semibold">Recent Patients</span>
                </div>
                <button onClick={() => openPatientModal("add")} className="flex items-center gap-1 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-teal-800">
                  <Plus className="h-3.5 w-3.5" /> Add Patient
                </button>
              </div>
              <p className="mb-4 text-xs text-stone-400">Patients who visited recently</p>
              <div className="space-y-2">
                {filteredPatients.map((p) => (
                  <div key={p.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border border-stone-100 px-4 py-3 transition hover:bg-stone-50 gap-2 sm:gap-0">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-700">{p.name.split(" ").map((n) => n[0]).join("")}</div>
                      <div>
                        <p className="text-sm font-medium">{p.name}</p>
                        <p className="text-[11px] text-stone-400">{p.age} years · {p.condition}</p>
                        <p className="text-[11px] text-stone-300">Last visit: {p.visit}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button onClick={() => openPatientModal("view", p)} className="rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium transition hover:bg-stone-50"><span className="flex items-center gap-1"><Eye className="h-3 w-3" /> View</span></button>
                      <button onClick={() => openPatientModal("edit", p)} className="rounded-lg p-1.5 text-stone-400 transition hover:bg-stone-100 hover:text-stone-600"><Edit3 className="h-3.5 w-3.5" /></button>
                      <button onClick={() => setDeleteConfirm({ type: "patient", id: p.id })} className="rounded-lg p-1.5 text-stone-400 transition hover:bg-red-50 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                ))}
                {filteredPatients.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-12 text-stone-400"><Inbox className="h-8 w-8 mb-2" /><p className="text-sm">No patients found</p>{searchQuery && <p className="text-xs">Try a different search term</p>}</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-stone-100 bg-white shadow-sm">
              <div className="p-5">
                <p className="mb-1 font-[family-name:var(--font-display)] font-semibold">Patient Age Distribution</p>
                <p className="mb-5 text-xs text-stone-400">Overview by age group · {patients.length} total patients</p>
                <div className="space-y-4">
                  {ageDist.map((row) => (
                    <div key={row.range}>
                      <div className="mb-1 flex justify-between text-xs"><span className="text-stone-400">{row.range}</span><span className="font-medium">{row.count} patients</span></div>
                      <div className="h-2 overflow-hidden rounded-full bg-stone-100"><div className="h-full rounded-full bg-gradient-to-r from-teal-600 to-ocean-500 transition-all duration-1000" style={{ width: `${row.pct}%` }} /></div>
                    </div>
                  ))}
                  {ageDist.every(r => r.count === 0) && <p className="text-center text-sm text-stone-400 py-8">No patient data available</p>}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-stone-100 bg-white shadow-sm">
              <div className="p-5">
                <p className="mb-1 font-[family-name:var(--font-display)] font-semibold">Appointment Types</p>
                <p className="mb-5 text-xs text-stone-400">Distribution by category · {appointments.length} total</p>
                <div className="space-y-4">
                  {apptTypes.map((row) => (
                    <div key={row.type}>
                      <div className="mb-1 flex justify-between text-xs"><span className="text-stone-400">{row.type}</span><span className="font-medium">{row.count} ({row.pct}%)</span></div>
                      <div className="h-2 overflow-hidden rounded-full bg-stone-100"><div className="h-full rounded-full transition-all duration-1000" style={{ width: `${row.pct}%`, backgroundColor: row.color }} /></div>
                    </div>
                  ))}
                  {apptTypes.every(r => r.count === 0) && <p className="text-center text-sm text-stone-400 py-8">No appointment data available</p>}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Contact Info Bar */}
        <div className="mt-5 rounded-xl border border-stone-100 bg-white p-4 shadow-sm">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { Icon: Phone, label: "Phone", value: siteConfig.phone },
              { Icon: Mail, label: "Email", value: "info@careplusk.lk" },
              { Icon: MapPin, label: "Location", value: siteConfig.address },
              { Icon: Clock, label: "Hours", value: "Mon-Fri 7AM-9PM" },
            ].map(({ Icon, label, value }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700"><Icon className="h-3.5 w-3.5" /></div>
                <div>
                  <p className="text-[11px] text-stone-400">{label}</p>
                  <p className="text-xs font-medium text-stone-800">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* =================== MODALS =================== */}

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-4 sm:p-6 shadow-xl">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-red-50"><AlertCircle className="h-5 w-5 text-red-600" /></div>
            <h3 className="mb-1 text-lg font-semibold text-stone-900">Delete {deleteConfirm.type === "patient" ? "Patient" : "Appointment"}</h3>
            <p className="mb-5 text-sm text-stone-500">This action cannot be undone. Are you sure you want to proceed?</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 rounded-lg border border-stone-200 py-2 text-sm font-medium transition hover:bg-stone-50">Cancel</button>
              <button onClick={() => deleteConfirm.type === "patient" ? deletePatient(deleteConfirm.id) : deleteAppointment(deleteConfirm.id)} className="flex-1 rounded-lg bg-red-600 py-2 text-sm font-medium text-white transition hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Patient Modal (Add/Edit) */}
      {(patientModal === "add" || patientModal === "edit") && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-stone-900">{patientModal === "edit" ? "Edit Patient" : "Add New Patient"}</h3>
              <button onClick={() => setPatientModal(null)} className="rounded-lg p-1 text-stone-400 transition hover:bg-stone-100 hover:text-stone-600"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">Full Name *</label>
                <input value={patientForm.name || ""} onChange={e => setPatientForm({ ...patientForm, name: e.target.value })} className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition ${formErrors.name ? "border-red-300 focus:border-red-500" : "border-stone-200 focus:border-teal-500"}`} placeholder="e.g. Sunil Perera" />
                {formErrors.name && <p className="mt-1 text-xs text-red-500">{formErrors.name}</p>}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-600">Age *</label>
                  <input type="number" value={patientForm.age || ""} onChange={e => setPatientForm({ ...patientForm, age: Number(e.target.value) })} className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition ${formErrors.age ? "border-red-300 focus:border-red-500" : "border-stone-200 focus:border-teal-500"}`} placeholder="e.g. 45" />
                  {formErrors.age && <p className="mt-1 text-xs text-red-500">{formErrors.age}</p>}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-600">Condition *</label>
                  <input value={patientForm.condition || ""} onChange={e => setPatientForm({ ...patientForm, condition: e.target.value })} className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition ${formErrors.condition ? "border-red-300 focus:border-red-500" : "border-stone-200 focus:border-teal-500"}`} placeholder="e.g. Hypertension" />
                  {formErrors.condition && <p className="mt-1 text-xs text-red-500">{formErrors.condition}</p>}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-600">Phone *</label>
                  <input value={patientForm.phone || ""} onChange={e => setPatientForm({ ...patientForm, phone: e.target.value })} className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition ${formErrors.phone ? "border-red-300 focus:border-red-500" : "border-stone-200 focus:border-teal-500"}`} placeholder="+94 77 123 4567" />
                  {formErrors.phone && <p className="mt-1 text-xs text-red-500">{formErrors.phone}</p>}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-600">Email</label>
                  <input type="email" value={patientForm.email || ""} onChange={e => setPatientForm({ ...patientForm, email: e.target.value })} className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm outline-none transition focus:border-teal-500" placeholder="patient@email.lk" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">Last Visit</label>
                <input value={patientForm.visit || ""} onChange={e => setPatientForm({ ...patientForm, visit: e.target.value })} className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm outline-none transition focus:border-teal-500" placeholder="e.g. Today, 2 days ago" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">Notes</label>
                <textarea value={patientForm.notes || ""} onChange={e => setPatientForm({ ...patientForm, notes: e.target.value })} rows={3} className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm outline-none transition focus:border-teal-500" placeholder="Medical notes, prescriptions, follow-ups..." />
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setPatientModal(null)} className="flex-1 rounded-lg border border-stone-200 py-2.5 text-sm font-medium transition hover:bg-stone-50">Cancel</button>
              <button onClick={savePatient} className="flex-1 rounded-lg bg-teal-700 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800"><span className="flex items-center justify-center gap-2"><Save className="h-4 w-4" /> Save Patient</span></button>
            </div>
          </div>
        </div>
      )}

      {/* Patient View Modal */}
      {patientModal === "view" && selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-4 sm:p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-stone-900">Patient Profile</h3>
              <button onClick={() => setPatientModal(null)} className="rounded-lg p-1 text-stone-400 transition hover:bg-stone-100 hover:text-stone-600"><X className="h-5 w-5" /></button>
            </div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-lg font-bold text-teal-700">{selectedPatient.name.split(" ").map(n => n[0]).join("")}</div>
              <div>
                <p className="text-base font-semibold text-stone-900">{selectedPatient.name}</p>
                <p className="text-sm text-stone-500">{selectedPatient.age} years old · {selectedPatient.condition}</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg bg-stone-50 px-3 py-2"><Phone className="h-4 w-4 text-stone-400" /><span className="text-sm text-stone-700">{selectedPatient.phone}</span></div>
              {selectedPatient.email && <div className="flex items-center gap-3 rounded-lg bg-stone-50 px-3 py-2"><Mail className="h-4 w-4 text-stone-400" /><span className="text-sm text-stone-700">{selectedPatient.email}</span></div>}
              <div className="flex items-center gap-3 rounded-lg bg-stone-50 px-3 py-2"><Clock className="h-4 w-4 text-stone-400" /><span className="text-sm text-stone-700">Last visit: {selectedPatient.visit}</span></div>
              {selectedPatient.notes && (
                <div className="rounded-lg bg-stone-50 px-3 py-2">
                  <p className="mb-1 text-[11px] font-medium text-stone-500">Notes</p>
                  <p className="text-sm text-stone-700">{selectedPatient.notes}</p>
                </div>
              )}
            </div>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setPatientModal(null)} className="flex-1 rounded-lg border border-stone-200 py-2.5 text-sm font-medium transition hover:bg-stone-50">Close</button>
              <button onClick={() => openPatientModal("edit", selectedPatient)} className="flex-1 rounded-lg bg-teal-700 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800">Edit Patient</button>
            </div>
          </div>
        </div>
      )}

      {/* Appointment Modal (Add/Edit) */}
      {(apptModal === "add" || apptModal === "edit") && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-4 sm:p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-stone-900">{apptModal === "edit" ? "Edit Appointment" : "Schedule Appointment"}</h3>
              <button onClick={() => setApptModal(null)} className="rounded-lg p-1 text-stone-400 transition hover:bg-stone-100 hover:text-stone-600"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">Patient Name *</label>
                <input value={apptForm.name || ""} onChange={e => setApptForm({ ...apptForm, name: e.target.value })} className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition ${formErrors.name ? "border-red-300 focus:border-red-500" : "border-stone-200 focus:border-teal-500"}`} placeholder="e.g. Sunil Perera" />
                {formErrors.name && <p className="mt-1 text-xs text-red-500">{formErrors.name}</p>}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-600">Time *</label>
                  <input value={apptForm.time || ""} onChange={e => setApptForm({ ...apptForm, time: e.target.value })} className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition ${formErrors.time ? "border-red-300 focus:border-red-500" : "border-stone-200 focus:border-teal-500"}`} placeholder="09:00 AM" />
                  {formErrors.time && <p className="mt-1 text-xs text-red-500">{formErrors.time}</p>}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-600">Type *</label>
                  <select value={apptForm.type || "Check-up"} onChange={e => setApptForm({ ...apptForm, type: e.target.value as Appointment["type"] })} className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm outline-none transition focus:border-teal-500">
                    {["Check-up", "Consultation", "Follow-up", "Treatment", "Emergency"].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-600">Status</label>
                  <select value={apptForm.status || "upcoming"} onChange={e => setApptForm({ ...apptForm, status: e.target.value as Appointment["status"] })} className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm outline-none transition focus:border-teal-500">
                    {["upcoming", "completed", "cancelled", "in-progress"].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-600">Phone</label>
                  <input value={apptForm.phone || ""} onChange={e => setApptForm({ ...apptForm, phone: e.target.value })} className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm outline-none transition focus:border-teal-500" placeholder="+94 77 123 4567" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">Notes</label>
                <textarea value={apptForm.notes || ""} onChange={e => setApptForm({ ...apptForm, notes: e.target.value })} rows={3} className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm outline-none transition focus:border-teal-500" placeholder="Reason for visit, symptoms, notes..." />
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setApptModal(null)} className="flex-1 rounded-lg border border-stone-200 py-2.5 text-sm font-medium transition hover:bg-stone-50">Cancel</button>
              <button onClick={saveAppointment} className="flex-1 rounded-lg bg-teal-700 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800"><span className="flex items-center justify-center gap-2"><CalendarPlus className="h-4 w-4" /> Save Appointment</span></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
