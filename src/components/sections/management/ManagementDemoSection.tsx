"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Bell,
  CheckCircle2,
  Wrench,
  Sparkles,
  DollarSign,
  ShieldCheck,
  Smartphone,
  ChevronRight,
  Filter,
  RefreshCw,
  PlusCircle,
  Home,
  UserCheck,
  TrendingUp,
  Zap,
} from "lucide-react";
import Reveal from "@/components/kit/Reveal";
import CornerTicks from "@/components/kit/CornerTicks";

interface NotificationItem {
  id: string;
  category: "cleaning" | "maintenance" | "revenue" | "security";
  title: string;
  message: string;
  time: string;
  status: string;
  detail: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    category: "revenue",
    title: "Net Owner Deposit Processed",
    message: "$5,200.00 transferred to your account (24% management fee deducted).",
    time: "2m ago",
    status: "Verified Payout",
    detail: "Gross Booking: $6,842.10 | Hostline Service Cut (24%): $1,642.10 | Owner Net Payout: $5,200.00",
  },
  {
    id: "notif-2",
    category: "maintenance",
    title: "Leaky Pipe Repair Dispatched",
    message: "Master bathroom sink leak reported. Certified plumber dispatched & on site.",
    time: "14m ago",
    status: "Technician On Site",
    detail: "Dispatched Local Tech: Apex Plumbing Services. Resolution ETA: 45 mins. Zero cost to owner under Hostline Shield coverage.",
  },
  {
    id: "notif-3",
    category: "cleaning",
    title: "5-Star Housekeeping Turnover Complete",
    message: "Lake Geneva estate cleaned, restocked, & inspected with 16 photo checks.",
    time: "42m ago",
    status: "Turnover Passed",
    detail: "Crew #4 Lead: Sarah Jenkins. High-touch surfaces sanitized, luxury linens replaced, welcome amenities restocked.",
  },
  {
    id: "notif-4",
    category: "security",
    title: "Guest Smart Keyless Entry Verified",
    message: "Confirmed arrival for 4-night stay at Lake Geneva Waterfront Estate.",
    time: "1h ago",
    status: "Guest Checked In",
    detail: "Guest ID verified, digital key code #8492 issued. Concierge greeted guest via smart tablet.",
  },
];

const PRESET_EVENT_TRIGGERS: Omit<NotificationItem, "id">[] = [
  {
    category: "cleaning",
    title: "Turnover Cleaning Scheduled",
    message: "Top local housekeeping crew assigned for 11:00 AM check-out turnover.",
    time: "Just now",
    status: "Crew Dispatched",
    detail: "Hostline automated dispatch system assigned local Elite Cleaners. 14-point sanitation protocol active.",
  },
  {
    category: "maintenance",
    title: "HVAC Inspection Completed",
    message: "Routine quarterly AC filter replacement & temperature tuning verified.",
    time: "Just now",
    status: "Maintenance Done",
    detail: "Certified technician completed inspection. System operating at peak efficiency.",
  },
  {
    category: "revenue",
    title: "Dynamic Price Surge Applied",
    message: "Weekend nightly rate automatically adjusted from $720 to $880 (+22%).",
    time: "Just now",
    status: "Revenue Tuned",
    detail: "High-demand local event detected. Dynamic pricing engine optimized yield for maximum return.",
  },
  {
    category: "security",
    title: "Doorbell Camera Event Clear",
    message: "Smart video lock confirmed guest entry with zero noise/occupancy anomalies.",
    time: "Just now",
    status: "Secure & Clear",
    detail: "NoiseAware monitor active at 42dB (well below threshold). Security perimeter locked.",
  },
];

export default function ManagementDemoSection() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedNotif, setSelectedNotif] = useState<NotificationItem | null>(null);
  const [grossRevenue, setGrossRevenue] = useState<number>(8500);
  const [customNoticeCount, setCustomNoticeCount] = useState<number>(0);

  const fee24 = Math.round(grossRevenue * 0.24);
  const ownerPayout = grossRevenue - fee24;

  const filteredNotifications = notifications.filter((item) => {
    if (activeFilter === "all") return true;
    return item.category === activeFilter;
  });

  const handleSimulateEvent = () => {
    const nextPreset = PRESET_EVENT_TRIGGERS[customNoticeCount % PRESET_EVENT_TRIGGERS.length];
    const newNotif: NotificationItem = {
      ...nextPreset,
      id: `custom-${Date.now()}`,
    };
    setNotifications((prev) => [newNotif, ...prev]);
    setCustomNoticeCount((prev) => prev + 1);
  };

  const handleResetNotifications = () => {
    setNotifications(INITIAL_NOTIFICATIONS);
    setSelectedNotif(null);
  };

  return (
    <section className="relative z-[1] overflow-hidden py-[var(--section-space)] bg-background text-foreground">
      {/* Background Subtle Ambient Glow matching home page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_12%,transparent)_0%,transparent_70%)] blur-3xl"
      />

      <div className="w-[var(--container)] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-[1.25rem] max-w-3xl mb-[clamp(2.5rem,4vw,4rem)]">
          <Reveal variant="fade" delay={0.1}>
            <p className="w-fit whitespace-nowrap rounded-[calc(var(--radius)*0.5)] bg-accent px-[0.375rem] py-[0.25rem] font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground">
              24% Flat Fee • Hands-Off Model
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <h2 className="max-w-[14em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
              Complete Property Oversight.{" "}
              <span className="text-accent italic">24% Simple Fee.</span>
            </h2>
          </Reveal>

          <Reveal variant="up" delay={0.3}>
            <p className="max-w-[32em] text-pretty text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              Experience true hands-off short-term rental management. Hostline dispatches certified local housekeeping crews, licensed repair technicians, and manages 24/7 guest hospitality — all for a transparent 24% cut of rental earnings.
            </p>
          </Reveal>
        </div>

        {/* 4 Core Pillars of Hands-Off Model */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--gap)] mb-[clamp(3rem,5vw,5rem)]">
          {[
            {
              icon: DollarSign,
              title: "Transparent 24% Cut",
              description: "No setup costs or hidden maintenance markups. We take a flat 24% service cut of rental revenue only when your property earns.",
              badge: "76% Direct Payout to Owner",
              delay: 0.3,
            },
            {
              icon: Sparkles,
              title: "Top Local Cleaning Crews",
              description: "Vetted 5-star housekeeping dispatched automatically after every check-out, with high-touch photo inspection verification.",
              badge: "Automated Turnover Logistics",
              delay: 0.4,
            },
            {
              icon: Wrench,
              title: "On-Demand Technicians",
              description: "Immediate dispatch of licensed local plumbers, electricians, and HVAC technicians for rapid, hassle-free repair resolution.",
              badge: "24/7 Rapid Incident Response",
              delay: 0.5,
            },
            {
              icon: UserCheck,
              title: "Full Concierge & Security",
              description: "24/7 multi-channel guest support, keyless digital locks, and real-time smart monitoring so you never deal with midnight calls.",
              badge: "100% Hands-Free Ownership",
              delay: 0.6,
            },
          ].map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <Reveal key={idx} variant="up" delay={pillar.delay}>
                <div className="relative flex min-w-0 h-full">
                  <CornerTicks show delay={pillar.delay} className="-m-[0.625rem]" />
                  <div className="kit-card flex w-full flex-col p-[clamp(1.25rem,2vw,2rem)] [container-type:inline-size] justify-between h-full border border-border">
                    <div>
                      <div aria-hidden="true" className="grid size-[2.3rem] shrink-0 place-items-center rounded-full bg-accent text-accent-foreground mb-4">
                        <IconComponent className="size-5" />
                      </div>
                      <h3 className="text-[length:var(--text-h3)] leading-[1.1] tracking-[-0.04em] mb-2 font-medium">
                        {pillar.title}
                      </h3>
                      <p className="text-[length:var(--text-small)] leading-[1.45] text-muted-foreground">
                        {pillar.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-border font-mono text-[length:var(--text-label)] uppercase text-accent">
                      {pillar.badge}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Smartphone Live Interactive Demo & Fee Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(1.5rem,3vw,2.5rem)] items-start">
          
          {/* Left Column: Interactive Controls & 24% Payout Calculator */}
          <div className="lg:col-span-5 flex flex-col gap-[clamp(1.25rem,2.5vw,2rem)]">
            
            {/* Real-Time Owner Portal Card */}
            <Reveal variant="up" delay={0.3}>
              <div className="relative flex min-w-0">
                <CornerTicks show delay={0.35} className="-m-[0.625rem]" />
                <div className="kit-card flex w-full flex-col p-[clamp(1.25rem,2vw,2rem)] border border-border">
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
                    <div aria-hidden="true" className="grid size-[2.25rem] shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                      <Smartphone className="size-5" />
                    </div>
                    <div>
                      <h3 className="text-[length:var(--text-h3)] font-medium leading-none mb-1 font-[family-name:var(--font-heading)]">Real-Time Owner Portal</h3>
                      <p className="text-[length:var(--text-label)] font-mono uppercase text-muted-foreground">Test the interactive notification feed</p>
                    </div>
                  </div>

                  <p className="text-[length:var(--text-small)] text-muted-foreground mb-6 leading-relaxed">
                    As a Hostline owner, you receive instant real-time pushes for every event — from guest check-ins to cleaning approvals, technician dispatches, and automatic revenue deposits.
                  </p>

                  {/* Simulation Action Buttons */}
                  <div className="space-y-3 mb-6">
                    <button
                      type="button"
                      onClick={handleSimulateEvent}
                      className="btn-primary w-full justify-between"
                    >
                      <span className="btn-label flex items-center gap-2">
                        <PlusCircle className="size-4" />
                        Simulate Live Push Notification
                      </span>
                      <div aria-hidden="true" className="grid size-[1.25rem] shrink-0 place-items-center rounded-[calc(var(--radius)*0.5)] bg-deep text-deep-foreground">
                        <ChevronRight className="size-3" />
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetNotifications}
                      className="btn-secondary w-full justify-between"
                    >
                      <span className="btn-label flex items-center gap-2">
                        <RefreshCw className="size-3.5" />
                        Reset Notification Log
                      </span>
                      <div aria-hidden="true" className="grid size-[1.25rem] shrink-0 place-items-center rounded-[calc(var(--radius)*0.5)] bg-accent text-accent-foreground">
                        <ChevronRight className="size-3" />
                      </div>
                    </button>
                  </div>

                  {/* Filter Tabs */}
                  <div className="space-y-2">
                    <label className="text-[length:var(--text-label)] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Filter className="size-3.5" />
                      <span>Filter Push Category:</span>
                    </label>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {[
                        { id: "all", label: "All Logs" },
                        { id: "revenue", label: "Payouts (24%)" },
                        { id: "maintenance", label: "Technicians" },
                        { id: "cleaning", label: "Housekeeping" },
                        { id: "security", label: "Guest Access" },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveFilter(tab.id)}
                          className={`px-3 py-1.5 rounded-[calc(var(--radius)*0.5)] font-mono text-[length:var(--text-label)] uppercase leading-none transition-colors ${
                            activeFilter === tab.id
                              ? "bg-accent text-accent-foreground font-semibold"
                              : "bg-muted text-muted-foreground hover:text-foreground border border-border"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* 24% Service Fee Revenue Breakdown Widget */}
            <Reveal variant="up" delay={0.4}>
              <div className="relative flex min-w-0">
                <CornerTicks show delay={0.45} className="-m-[0.625rem]" />
                <div className="kit-card flex w-full flex-col p-[clamp(1.25rem,2vw,2rem)] border border-accent/40 bg-card">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="size-5 text-accent" />
                      <h3 className="text-[length:var(--text-h3)] font-medium leading-none font-[family-name:var(--font-heading)]">24% Cut Calculator</h3>
                    </div>
                    <span className="w-fit whitespace-nowrap rounded-[calc(var(--radius)*0.5)] bg-accent/20 border border-accent/30 px-[0.375rem] py-[0.25rem] font-mono text-[length:var(--text-label)] uppercase leading-none text-accent">
                      Transparent Model
                    </span>
                  </div>

                  <div className="space-y-4 mb-4">
                    <div>
                      <div className="flex justify-between font-mono text-[length:var(--text-label)] uppercase mb-2">
                        <span className="text-muted-foreground">Est. Monthly Gross Revenue:</span>
                        <span className="text-foreground font-bold">${grossRevenue.toLocaleString()}</span>
                      </div>
                      <input
                        type="range"
                        min="3000"
                        max="25000"
                        step="500"
                        value={grossRevenue}
                        onChange={(e) => setGrossRevenue(Number(e.target.value))}
                        className="w-full accent-accent bg-input h-2 rounded-lg cursor-pointer"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border">
                      <div className="p-3 rounded-[var(--radius)] bg-muted border border-border">
                        <span className="text-[length:var(--text-label)] font-mono uppercase text-muted-foreground block mb-1">Hostline Fee (24%):</span>
                        <span className="text-base font-mono font-medium text-muted-foreground">
                          -${fee24.toLocaleString()}
                        </span>
                      </div>
                      <div className="p-3 rounded-[var(--radius)] bg-accent/15 border border-accent/40 text-accent">
                        <span className="text-[length:var(--text-label)] font-mono uppercase font-semibold block mb-1">Your Net Owner Payout:</span>
                        <span className="text-lg font-mono font-bold text-accent">
                          ${ownerPayout.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[length:var(--text-label)] font-mono text-muted-foreground italic">
                    *Includes full housekeeping dispatch, maintenance coordination, dynamic pricing optimization, and 24/7 guest communications with zero owner effort.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive Smartphone Mockup */}
          <div className="lg:col-span-7 flex justify-center">
            <Reveal variant="up" delay={0.3}>
              <div className="relative w-full max-w-[420px] mx-auto">
                {/* Phone Outer Frame */}
                <div className="relative rounded-[var(--radius-card)] p-4 bg-deep shadow-2xl border border-border isolate">
                  
                  {/* Smartphone Top Speaker / Dynamic Notch */}
                  <div className="absolute top-7 left-1/2 -translate-x-1/2 h-5 w-28 bg-card border border-border rounded-full z-30 flex items-center justify-between px-2.5">
                    <div className="size-2.5 rounded-full bg-border" />
                    <div className="size-1.5 rounded-full bg-accent animate-pulse" />
                  </div>

                  {/* Smartphone Screen Area */}
                  <div className="relative rounded-[var(--radius)] bg-background overflow-hidden border border-border text-foreground min-h-[640px] flex flex-col">
                    
                    {/* Status Bar */}
                    <div className="pt-3 px-6 pb-2 flex justify-between items-center font-mono text-[11px] text-muted-foreground select-none border-b border-border bg-card">
                      <span>9:41 AM</span>
                      <div className="flex items-center gap-1.5">
                        <Zap className="size-3 text-accent" />
                        <span>5G</span>
                        <div className="w-5 h-2.5 border border-muted-foreground rounded-xs p-0.5 flex items-center">
                          <div className="h-full w-3/4 bg-accent rounded-2xs" />
                        </div>
                      </div>
                    </div>

                    {/* App Bar Header */}
                    <div className="px-5 py-3 bg-card border-b border-border flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="size-8 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent font-bold text-xs font-mono">
                          H
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-xs font-semibold tracking-wide font-sans text-foreground">HOSTLINE OS</h4>
                            <span className="size-2 rounded-full bg-accent animate-ping" />
                          </div>
                          <p className="text-[10px] text-muted-foreground font-mono">Lake Geneva Estate • Live Feed</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-accent/15 text-accent border border-accent/30">
                          Active Monitor
                        </span>
                      </div>
                    </div>

                    {/* Smartphone Screen Body - Notification List */}
                    <div className="flex-grow p-4 overflow-y-auto space-y-3 max-h-[460px] scrollbar-thin">
                      <div className="flex justify-between items-center font-mono text-[11px] text-muted-foreground px-1">
                        <span>REAL-TIME NOTIFICATIONS</span>
                        <span>{filteredNotifications.length} EVENTS</span>
                      </div>

                      <AnimatePresence mode="popLayout">
                        {filteredNotifications.map((notif) => {
                          const isSelected = selectedNotif?.id === notif.id;
                          return (
                            <motion.div
                              key={notif.id}
                              layout
                              initial={{ opacity: 0, y: -20, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              transition={{ duration: 0.35, ease: "easeOut" }}
                              onClick={() => setSelectedNotif(isSelected ? null : notif)}
                              className={`p-3.5 rounded-[var(--radius)] border transition-all cursor-pointer ${
                                isSelected
                                  ? "bg-accent/10 border-accent shadow-md ring-1 ring-accent/30"
                                  : "bg-card border-border hover:border-border/80"
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                {/* Icon Pill */}
                                <div
                                  className={`size-9 rounded-[calc(var(--radius)*0.75)] flex items-center justify-center shrink-0 mt-0.5 ${
                                    notif.category === "revenue"
                                      ? "bg-accent/20 text-accent border border-accent/40"
                                      : notif.category === "maintenance"
                                      ? "bg-blue-500/20 text-blue-400 border border-blue-500/40"
                                      : notif.category === "cleaning"
                                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                                      : "bg-purple-500/20 text-purple-400 border border-purple-500/40"
                                  }`}
                                >
                                  {notif.category === "revenue" && <DollarSign className="size-4" />}
                                  {notif.category === "maintenance" && <Wrench className="size-4" />}
                                  {notif.category === "cleaning" && <Sparkles className="size-4" />}
                                  {notif.category === "security" && <ShieldCheck className="size-4" />}
                                </div>

                                {/* Text Content */}
                                <div className="flex-grow min-w-0">
                                  <div className="flex items-center justify-between gap-1 mb-1">
                                    <h5 className="text-xs font-semibold text-foreground truncate">{notif.title}</h5>
                                    <span className="text-[10px] font-mono text-muted-foreground shrink-0">{notif.time}</span>
                                  </div>
                                  <p className="text-[11px] text-muted-foreground leading-snug line-clamp-2">{notif.message}</p>
                                  
                                  {/* Badge Pill */}
                                  <div className="mt-2 flex items-center justify-between text-[10px] font-mono">
                                    <span className="px-2 py-0.5 rounded bg-muted text-foreground border border-border">
                                      {notif.status}
                                    </span>
                                    <span className="text-accent hover:underline flex items-center gap-0.5">
                                      <span>{isSelected ? "Hide details" : "Tap to inspect"}</span>
                                      <ChevronRight className={`size-3 transition-transform ${isSelected ? "rotate-90" : ""}`} />
                                    </span>
                                  </div>

                                  {/* Expanded Log Panel */}
                                  {isSelected && (
                                    <motion.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: "auto" }}
                                      exit={{ opacity: 0, height: 0 }}
                                      className="mt-3 pt-3 border-t border-border text-[11px] space-y-2 bg-muted p-2.5 rounded-[calc(var(--radius)*0.5)]"
                                    >
                                      <div className="flex items-center gap-1.5 text-accent font-mono text-[10px]">
                                        <CheckCircle2 className="size-3" />
                                        <span>AUTOMATED DISPATCH VERIFIED</span>
                                      </div>
                                      <p className="font-sans leading-relaxed text-foreground/90">{notif.detail}</p>
                                      <div className="text-[10px] text-muted-foreground font-mono pt-1">
                                        Hostline Ops ID: #HST-9402
                                      </div>
                                    </motion.div>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    </div>

                    {/* Smartphone Bottom Navigation Bar */}
                    <div className="mt-auto p-3 bg-card border-t border-border flex items-center justify-around text-muted-foreground">
                      <div className="flex flex-col items-center gap-0.5 text-accent">
                        <Bell className="size-4" />
                        <span className="text-[9px] font-mono">Activity</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5 hover:text-foreground cursor-pointer">
                        <Home className="size-4" />
                        <span className="text-[9px] font-mono">Property</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5 hover:text-foreground cursor-pointer">
                        <DollarSign className="size-4" />
                        <span className="text-[9px] font-mono">Payouts</span>
                      </div>
                    </div>

                    {/* Bottom Home Indicator Bar */}
                    <div className="py-2 bg-card flex justify-center">
                      <div className="h-1 w-28 bg-muted-foreground/40 rounded-full" />
                    </div>

                  </div>
                </div>

                {/* Decorative Side Glow */}
                <div aria-hidden="true" className="absolute -inset-4 bg-gradient-to-r from-accent/10 via-accent/5 to-accent/10 rounded-[var(--radius-card)] blur-xl -z-10 opacity-70" />
              </div>
            </Reveal>
          </div>

        </div>

      </div>
    </section>
  );
}
