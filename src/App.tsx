import { useState } from "react";
import { Check, Users2, CalendarDays, DollarSign, RefreshCw, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing2026() {
  // Allow runtime overrides via URL params: ?logo=...&hero=...
  const getParam = (k: string) => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get(k) || '';
  };
  const LOGO_URL = getParam('logo') || '/images/logo.png';
  const HERO_URL = getParam('hero') || '/images/healthcare-team.jpg';
  const [form, setForm] = useState({
    facility: "",
    contact: "",
    email: "",
    phone: "",
    state: "",
    roles: "RNs, CNAs, Caregivers",
    monthlyNeed: "",
    startMonth: "January 2026",
    notes: "",
  });

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-blue-50 text-neutral-900">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-sky-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={LOGO_URL} alt="World Nurses" className="w-10 h-10 rounded-full object-cover"/>
            <span className="font-semibold tracking-tight text-sky-800">World Nurses</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-sky-700">
            <a href="#why" className="hover:text-sky-900">Why 2026</a>
            <a href="#path" className="hover:text-sky-900">Your Path</a>
            <a href="#program" className="hover:text-sky-900">Program</a>
            <a href="#faq" className="hover:text-sky-900">FAQ</a>
          </nav>
          <a href="#cta" className="inline-flex items-center gap-2 rounded-2xl border border-sky-700 text-sky-700 px-3 py-1.5 text-sm font-medium hover:bg-sky-700 hover:text-white">
            Join Rollout <ArrowRight className="w-4 h-4"/>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden text-center bg-cover bg-center" style={{ backgroundImage: `url(${HERO_URL})` }}>
        <div className="absolute inset-0 bg-sky-900/60" />
        <div className="relative max-w-4xl mx-auto px-4 py-28 text-white">
          <motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              2026: Stop Using Agencies.<br/>Own Your Workforce.
            </h1>
            <ul className="mt-8 space-y-4 text-lg md:text-xl font-medium">
              {[
                "Do you want caregivers on your own payroll?",
                "Do you want to pay no more than market rate?",
                "Do you want to eliminate arduous, costly turnover?",
                "Do you want a partner that provides an endless supply?",
              ].map((t, i) => (
                <li key={i} className="flex justify-center items-start gap-3">
                  <Check className="w-6 h-6 mt-0.5 text-emerald-400"/>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href="#cta" className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 text-white px-6 py-3 text-sm font-semibold hover:bg-emerald-600">
                Get on the Rollout List <ArrowRight className="w-4 h-4"/>
              </a>
              <a href="#program" className="inline-flex items-center gap-2 rounded-2xl border border-white px-6 py-3 text-sm font-semibold hover:bg-white hover:text-sky-800">
                See How It Works
              </a>
            </div>
            <p className="mt-4 text-xs text-emerald-200">
              Many Hawaii facilities have already expressed interest as we preview this program.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Section */}
      <section id="why" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-sky-800">What if you could have all of this?</h2>
          <ul className="mt-6 space-y-3 max-w-3xl mx-auto text-sky-700">
            {[
              "Own-payroll caregivers with culture fit",
              "No more than market-rate compensation",
              "Real turnover relief with guaranteed replacements",
              "Consistent supply matched to demand",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-3"><Check className="w-5 h-5 mt-0.5 text-emerald-500"/><span>{t}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Path Section */}
      <section id="path" className="py-16 bg-gradient-to-b from-sky-50 to-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-sky-800">Your Path to March 2026 Rollout</h2>
          <div className="mt-6 grid md:grid-cols-4 gap-4">
            {[
              { m: "Sign Up", d: "Now", i: <ArrowRight className="w-5 h-5 text-sky-600"/>, t: "Contract to reserve capacity." },
              { m: "Plan", d: "Dec ’25 / Jan ’26", i: <CalendarDays className="w-5 h-5 text-sky-600"/>, t: "We meet to lock demand & roles." },
              { m: "Guarantee", d: "Jan–Feb ’26", i: <Users2 className="w-5 h-5 text-sky-600"/>, t: "We guarantee your first 2 RNs." },
              { m: "Roll Out", d: "Mar ’26 →", i: <RefreshCw className="w-5 h-5 text-sky-600"/>, t: "Scale to any # caregivers you need." },
            ].map((s, i) => (
              <div key={i} className="rounded-3xl border border-sky-200 p-5 bg-white flex flex-col gap-2 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-semibold text-sky-800">{s.i}{s.m}</div>
                <p className="text-xs text-neutral-500">{s.d}</p>
                <p className="text-sm text-neutral-700">{s.t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Section */}
      <section id="program" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-sky-800">A Game‑Changing Sourcing Model</h2>
          <p className="mt-4 text-sky-700 max-w-3xl mx-auto text-center">
            We aren’t an agency as of 2026—and you shouldn’t use agencies either. Instead, we source, vet, and pipeline talent that joins <em>your</em> payroll from day one.
          </p>
          <ul className="mt-6 space-y-3 max-w-3xl mx-auto text-sky-700">
            {[
              "Large, ready pipeline: 100s of caregivers across roles",
              "Predictable cost structure at or below market",
              "Compliance-first credentialing & onboarding",
              "Capacity to scale quickly across units & sites",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-3"><Check className="w-5 h-5 mt-0.5 text-emerald-500"/><span>{t}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-20 bg-gradient-to-r from-sky-800 to-emerald-600 text-white">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl md:text-4xl font-bold">Join the 2026 Rollout</h2>
            <p className="mt-3 text-emerald-100 max-w-xl">Reserve capacity and lock in below‑market sourcing for caregivers on <em>your</em> payroll. We’ll reach out within one business day.</p>
          </div>

          <form onSubmit={(e)=> e.preventDefault()} className="bg-white text-neutral-900 rounded-3xl p-6 border border-sky-200 shadow">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-neutral-600">Facility</label>
                <input name="facility" value={form.facility} onChange={update} placeholder="Hospital / SNF / Clinic" className="w-full rounded-xl border border-neutral-300 px-3 py-2 mt-1"/>
              </div>
              <div>
                <label className="text-xs text-neutral-600">Contact person</label>
                <input name="contact" value={form.contact} onChange={update} placeholder="Full name" className="w-full rounded-xl border border-neutral-300 px-3 py-2 mt-1"/>
              </div>
              <div>
                <label className="text-xs text-neutral-600">Work email</label>
                <input name="email" type="email" value={form.email} onChange={update} placeholder="name@facility.com" className="w-full rounded-xl border border-neutral-300 px-3 py-2 mt-1"/>
              </div>
              <div>
                <label className="text-xs text-neutral-600">Phone</label>
                <input name="phone" value={form.phone} onChange={update} placeholder="(###) ###-####" className="w-full rounded-xl border border-neutral-300 px-3 py-2 mt-1"/>
              </div>
              <div>
                <label className="text-xs text-neutral-600">State</label>
                <input name="state" value={form.state} onChange={update} placeholder="HI, CA, AZ, FL…" className="w-full rounded-xl border border-neutral-300 px-3 py-2 mt-1"/>
              </div>
              <div>
                <label className="text-xs text-neutral-600">Monthly caregiver need</label>
                <input name="monthlyNeed" value={form.monthlyNeed} onChange={update} placeholder="e.g., 5–10" className="w-full rounded-xl border border-neutral-300 px-3 py-2 mt-1"/>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-neutral-600">Roles needed</label>
                <input name="roles" value={form.roles} onChange={update} className="w-full rounded-xl border border-neutral-300 px-3 py-2 mt-1"/>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-neutral-600">Target start</label>
                <input name="startMonth" value={form.startMonth} onChange={update} className="w-full rounded-xl border border-neutral-300 px-3 py-2 mt-1"/>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-neutral-600">Notes</label>
                <textarea name="notes" value={form.notes} onChange={update} placeholder="Anything specific we should prepare for your unit/site?" className="w-full rounded-xl border border-neutral-300 px-3 py-2 mt-1 min-h-[96px]"/>
              </div>
            </div>
            <button className="mt-4 w-full rounded-xl bg-emerald-500 text-white font-semibold py-3 inline-flex items-center justify-center gap-2 hover:bg-emerald-600">
              Reserve Capacity <ArrowRight className="w-4 h-4"/>
            </button>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-sky-800">FAQs</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {[
              {q: "How is this different from an agency?", a: "Caregivers join your payroll from day one. We source, vet, and pipeline talent without agency markups or temp-to-perm conversions."},
              {q: "What does \"below market\" mean?", a: "Through global sourcing at scale and streamlined onboarding, your total cost per hire targets ~20% savings vs. typical direct hiring."},
              {q: "What if someone isn’t a fit?", a: "We exchange any caregiver for free within guarantee windows and backfill quickly to avoid coverage gaps."},
              {q: "When can we start?", a: "Presentations & contracting begin November 2025, planning in Dec ’25 / Jan ’26, first 2 RNs by Feb ’26, full rollout March 2026."},
            ].map((f, i) => (
              <details key={i} className="group rounded-2xl border border-sky-200 bg-sky-50 p-5">
                <summary className="cursor-pointer list-none flex items-center justify-between font-medium text-sky-800">
                  <span>{f.q}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-open:rotate-90"/>
                </summary>
                <p className="mt-3 text-neutral-700 text-sm">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-sky-200 bg-sky-900 text-sky-100">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} World Nurses. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#cta" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
