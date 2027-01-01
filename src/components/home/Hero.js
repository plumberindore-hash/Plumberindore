'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  MapPin,
  PhoneCall,
  AlertTriangle,
  CheckCircle2,
  Zap,
  ArrowRight,
  Wrench,
  Wind,
  Droplets,
} from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { checkPincodeServiceability } from '../../data/pincodesData';
import { IS_BOOKING_ENABLED } from '../../config/serviceArea.js';

const SERVICE_CALLOUTS = [
  {
    id: 'plumber',
    label: 'PLUMBING',
    icon: Wrench,
    position: 'top-[10%] left-[2%] xl:left-[0%]',
    delayClass: 'animate-hero-float',
  },
  {
    id: 'ac-repair',
    label: 'AC SERVICE',
    icon: Wind,
    position: 'top-[16%] right-[1%] xl:right-[0%]',
    delayClass: 'animate-hero-float-delayed',
  },
  {
    id: 'ro-purifier',
    label: 'RO PURIFIER',
    icon: Droplets,
    position: 'bottom-[30%] left-[1%] xl:left-[-2%]',
    delayClass: 'animate-hero-float-delayed',
  },
  {
    id: 'electrician',
    label: 'ELECTRICAL',
    icon: Zap,
    position: 'bottom-[22%] right-[1%] xl:right-[0%]',
    delayClass: 'animate-hero-float',
  },
];

export default function Hero() {
  const { openBookingModal, setUserPincode } = useBooking();

  const [pincodeInput, setPincodeInput] = useState('');
  const [pincodeResult, setPincodeResult] = useState(null);

  const handlePincodeSearch = (e) => {
    e.preventDefault();
    const result = checkPincodeServiceability(pincodeInput);
    setPincodeResult(result);
    if (result.valid && result.serviceable && IS_BOOKING_ENABLED) {
      setUserPincode(pincodeInput);
    }
  };

  return (
    <section className="relative bg-[#060b19] text-white overflow-hidden min-h-[85vh] flex items-center pt-10 pb-16 md:pt-14 md:pb-20 border-b border-slate-800/80">
      {/* Background Navy Gradient, Subtle Grid & Glowing Amber/Gold Radial Accents */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#060b19] via-[#0a0f1d] to-[#060b19] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:26px_26px] opacity-20 pointer-events-none" />
      <div className="absolute -top-32 right-[10%] w-[28rem] h-[28rem] bg-amber-500/15 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-[-8rem] left-[-6rem] w-[24rem] h-[24rem] bg-amber-400/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Content & Actions */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left animate-hero-fade-up">
            {/* 1. Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0d152a]/90 border border-amber-400/35 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.12)]">
              <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
              <span>INDORE&apos;S #1 RATED DOORSTEP HOME REPAIR NETWORK</span>
            </div>

            {/* 2. Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight font-heading leading-[1.08]">
              <span className="text-white">Doorstep </span>
              <span className="text-[#fbbf24]">Home</span>
              <br />
              <span className="text-[#f59e0b]">Services</span>
            </h1>

            {/* 3. Subheadline */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Professional technicians at your home in 30 minutes. Fixed upfront pricing, zero inspection fee on repair.
            </p>

            {/* 4. Pincode Checker Card (Sleek Dark Glassmorphic Bar) */}
            <div className="pt-1 max-w-xl mx-auto lg:mx-0">
              <form
                onSubmit={handlePincodeSearch}
                className="bg-[#0d152a]/85 backdrop-blur-xl p-1.5 sm:p-2 rounded-2xl border border-slate-700/70 shadow-[0_12px_36px_rgba(0,0,0,0.45)] flex flex-col sm:flex-row items-stretch sm:items-center gap-2 focus-within:border-amber-400/60 transition-colors"
              >
                <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 bg-[#060b19]/80 rounded-xl border border-slate-800/90">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincodeInput}
                    onChange={(e) => setPincodeInput(e.target.value)}
                    placeholder="Enter 6-Digit Indore Pincode"
                    aria-label="Enter 6-Digit Indore Pincode"
                    className="w-full bg-transparent text-sm font-semibold text-white placeholder-slate-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold px-5 py-3 rounded-xl text-xs sm:text-sm shadow-md hover:shadow-[0_0_24px_rgba(245,158,11,0.45)] transition-all shrink-0 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Find Technicians</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Pincode Validation Feedback */}
              {pincodeResult && (
                <div
                  className={`mt-2.5 text-xs font-semibold p-3 rounded-xl border flex items-start gap-2.5 text-left ${
                    pincodeResult.valid && pincodeResult.serviceable && IS_BOOKING_ENABLED
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                      : 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                  }`}
                >
                  {pincodeResult.valid && pincodeResult.serviceable && IS_BOOKING_ENABLED ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  )}
                  <span className="leading-relaxed">{pincodeResult.message}</span>
                </div>
              )}
            </div>

            {/* 5. Primary CTA Buttons Row */}
            <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <button
                type="button"
                onClick={() => openBookingModal('ac-repair')}
                className="w-full sm:w-auto bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold px-7 py-3.5 rounded-xl shadow-[0_8px_24px_rgba(245,158,11,0.28)] hover:shadow-[0_0_28px_rgba(245,158,11,0.55)] text-sm transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                Book Doorstep Service Now
              </button>

              <a
                href="tel:+919752524398"
                className="w-full sm:w-auto bg-[#0d152a]/90 hover:bg-slate-800/90 text-white font-bold px-6 py-3.5 rounded-xl border border-slate-700/80 hover:border-amber-400/50 text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Helpline: +91 97525 24398</span>
              </a>
            </div>

            {/* 6. Bottom Trust Strip */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs font-medium text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Verified Professionals</span>
              </span>
              <span className="hidden sm:inline text-slate-600">|</span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>30-Min Dispatch Guarantee</span>
              </span>
              <span className="hidden sm:inline text-slate-600">|</span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>4.9/5 TrustScore</span>
              </span>
            </div>
          </div>

          {/* Right Column: 3D Isometric Visual & Floating UI Badges */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
            {/* Top Live Badge */}
            <div className="mb-3 lg:mb-0 lg:self-end lg:mr-2 z-20 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d152a]/90 backdrop-blur-md border border-emerald-500/35 text-[11px] font-semibold text-emerald-300 shadow-lg">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 animate-pulse" />
              </span>
              <span>LIVE: 52+ Vans Active Today Across Indore</span>
            </div>

            {/* Blended 3D Hero Illustration */}
            <div className="relative w-full max-w-[580px] min-h-[260px] sm:min-h-[340px] lg:min-h-[410px] mx-auto flex items-center justify-center py-2 lg:py-4">
              {/* Warm ambient glow behind 3D house */}
              <div className="absolute inset-8 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

              <img
                src="/api/hero-image"
                alt="PlumberIndore 3D Home Services — Technician and Service Van"
                className="relative z-10 w-full h-auto max-h-[410px] object-contain select-none [mask-image:radial-gradient(ellipse_at_center,black_62%,transparent_98%)]"
              />

              {/* 4 Clickable/Hoverable Glowing Service Callouts (Desktop Overlay) */}
              {SERVICE_CALLOUTS.map((service) => {
                const Icon = service.icon;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => openBookingModal(service.id)}
                    className={`hidden md:flex ${service.position} ${service.delayClass} absolute z-20 items-center gap-2 px-3 py-2 rounded-full bg-[#0d152a]/90 hover:bg-amber-400 text-white hover:text-slate-950 border border-amber-400/45 hover:border-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_26px_rgba(245,158,11,0.55)] backdrop-blur-md transition-all cursor-pointer group`}
                  >
                    <span className="w-6 h-6 rounded-full bg-amber-400/20 group-hover:bg-slate-950/15 flex items-center justify-center">
                      <Icon className="w-3.5 h-3.5 text-amber-400 group-hover:text-slate-950" />
                    </span>
                    <span className="text-[10px] font-extrabold tracking-wider uppercase whitespace-nowrap">
                      {service.label}
                    </span>
                  </button>
                );
              })}

              {/* Left Floating Rapid Response Card (Desktop) */}
              <div className="hidden lg:flex absolute bottom-12 -left-4 z-20 items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#0d152a]/90 backdrop-blur-md border border-slate-700/80 shadow-xl max-w-[270px] animate-hero-float">
                <div className="w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                    Rapid Response
                  </div>
                  <div className="text-[11px] font-medium text-slate-200 leading-snug">
                    Vijay Nagar &bull; Palasia &bull; Bhanwarkuan &bull; Rajwada
                  </div>
                </div>
              </div>

              {/* Bottom Shield Pill (Desktop) */}
              <div className="hidden lg:inline-flex absolute bottom-1 right-6 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d152a]/90 backdrop-blur-md border border-slate-700/80 text-[11px] font-semibold text-slate-200 shadow-lg">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Background Checked &amp; Insured</span>
              </div>
            </div>

            {/* Mobile/Tablet Compact Stacked Badges & Service Callouts */}
            <div className="w-full max-w-md space-y-3 mt-2 lg:hidden">
              <div className="grid grid-cols-2 gap-2 md:hidden">
                {SERVICE_CALLOUTS.map((service) => {
                  const Icon = service.icon;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => openBookingModal(service.id)}
                      className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#0d152a]/90 hover:bg-amber-400 text-white hover:text-slate-950 border border-amber-400/35 text-[11px] font-bold tracking-wider uppercase transition-all"
                    >
                      <Icon className="w-3.5 h-3.5 text-amber-400" />
                      <span>{service.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                <div className="w-full sm:w-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0d152a]/90 border border-slate-700/80 text-[11px] text-slate-200">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Rapid Response: Vijay Nagar &bull; Palasia &bull; Bhanwarkuan &bull; Rajwada</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0d152a]/90 border border-slate-700/80 text-[11px] font-semibold text-slate-200 shrink-0">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Background Checked &amp; Insured</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
