"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import TerminalReveal from "@/components/kit/TerminalReveal";
import TerminalNotch from "@/components/kit/TerminalNotch";

type NotificationItem = {
  id: string;
  type: "security" | "maintenance" | "cleaning" | "revenue" | "hvac";
  title: string;
  subtitle: string;
  detail: string;
  time: string;
  vendor?: string;
  badge: string;
  icon: string;
};

const initialNotifications: NotificationItem[] = [
  {
    id: "notif-1",
    type: "security",
    title: "Front Doorbell Rung",
    subtitle: "Ring Doorbell • Main Foyer",
    detail: "Guest arrived for 4-night stay. Keyless entry code verified & door locked automatically.",
    time: "2m ago",
    badge: "Smart Security",
    icon: "🔔",
  },
  {
    id: "notif-2",
    type: "maintenance",
    title: "Leaky Pipe Fixed",
    subtitle: "Dispatched Local Contractor",
    detail: "Plumber Dave (Apex Plumbing) replaced bathroom supply line gasket. Pressure tested & 100% leak-free.",
    time: "14m ago",
    vendor: "Dave & Sons Plumbing (Vetted Partner)",
    badge: "Repair Complete",
    icon: "🔧",
  },
  {
    id: "notif-3",
    type: "cleaning",
    title: "Turnover Housecleaning Verified",
    subtitle: "50-Point Inspection Passed",
    detail: "Sparkle Clean Co. finished turnover. Fresh luxury linens replaced, restocked guest amenities.",
    time: "48m ago",
    vendor: "Sparkle Clean Co. (Vetted Partner)",
    badge: "Cleanliness 100%",
    icon: "✨",
  },
  {
    id: "notif-4",
    type: "revenue",
    title: "Rental Payout Generated",
    subtitle: "Booking #HL-8942 Payout",
    detail: "Gross booking: $1,850. Hostline 24% full-service routing fee: $444. Net payout to owner: $1,406.",
    time: "2h ago",
    badge: "24% Fee Applied",
    icon: "💰",
  },
  {
    id: "notif-5",
    type: "hvac",
    title: "Thermostat Climate Adjusted",
    subtitle: "Eco Smart Sensor",
    detail: "Nest Thermostat adjusted to pre-arrival cooling target (71°F). All windows and doors secured.",
    time: "4h ago",
    badge: "Smart HVAC",
    icon: "🌡️",
  },
];

const simEvents: NotificationItem[] = [
  {
    id: "sim-1",
    type: "security",
    title: "Ring Doorbell Motion Detected",
    subtitle: "North Porch Camera",
    detail: "Package delivery dropped off at front entrance. Visual confirmation stored in media vault.",
    time: "Just now",
    badge: "Live Alert",
    icon: "🛡️",
  },
  {
    id: "sim-2",
    type: "maintenance",
    title: "HVAC Filter Serviced",
    subtitle: "Routine Preventive Care",
    detail: "Air Care Express installed HEPA filter replacement & checked compressor coolant lines.",
    time: "Just now",
    vendor: "Air Care Express (Vetted Partner)",
    badge: "Maintenance",
    icon: "🔧",
  },
  {
    id: "sim-3",
    type: "cleaning",
    title: "Mid-Stay Housekeeping Request",
    subtitle: "Guest Concierge Request",
    detail: "Custom towel refresh dispatched to local housekeeper team for 2:00 PM appointment.",
    time: "Just now",
    vendor: "Elite Housekeeping",
    badge: "Dispatched",
    icon: "✨",
  },
];

export default function LiveNotificationDemo() {
  const reduce = useReducedMotion();
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedNotif, setSelectedNotif] = useState<NotificationItem | null>(initialNotifications[1]);
  const [isSimulating, setIsSimulating] = useState(false);

  const filtered = notifications.filter((n) => {
    if (activeTab === "all") return true;
    if (activeTab === "maintenance") return n.type === "maintenance";
    if (activeTab === "security") return n.type === "security";
    if (activeTab === "cleaning") return n.type === "cleaning";
    if (activeTab === "revenue") return n.type === "revenue";
    return true;
  });

  const handleSimulateEvent = () => {
    if (isSimulating) return;
    setIsSimulating(true);

    setTimeout(() => {
      const nextEvent = simEvents[Math.floor(Math.random() * simEvents.length)];
      const newNotif = {
        ...nextEvent,
        id: `sim-${Date.now()}`,
      };
      setNotifications((prev) => [newNotif, ...prev]);
      setSelectedNotif(newNotif);
      setIsSimulating(false);
    }, 600);
  };

  return (
    <section id="live-demo" aria-label="Live Owner Phone Notifications Demo" className="relative py-[var(--section-space)] bg-deep text-deep-foreground">
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[56rem] flex-col items-center text-center">
          <div className="flex items-center gap-[0.625rem] mb-3">
            <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-accent" />
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-deep-foreground/80">
              Live Owner Screen Feed
            </p>
          </div>
          <TerminalTitleSweep
            text="Real-Time Phone Alerts."
            final="var(--deep-foreground)"
            className="max-w-[16em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.04em] font-heading font-normal"
          />
          <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-deep-foreground/75">
            Hostline routes your home to top-rated local cleaners, handymen, and repair technicians. For a simple{" "}
            <strong className="font-semibold text-accent">24% cut</strong> of rental income, we manage all the work while sending real-time updates directly to your phone.
          </p>
        </div>

        {/* Filter Pills & Simulator Trigger */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All Alerts" },
              { id: "maintenance", label: "Fixes & Repairs" },
              { id: "cleaning", label: "Housekeeping" },
              { id: "security", label: "Ring & Security" },
              { id: "revenue", label: "24% Cut & Payouts" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md px-3.5 py-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-colors ${
                  activeTab === tab.id
                    ? "bg-accent text-accent-foreground font-semibold"
                    : "bg-deep-foreground/10 text-deep-foreground/70 hover:bg-deep-foreground/15"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleSimulateEvent}
            disabled={isSimulating}
            className="btn-primary"
          >
            <span className="btn-label flex items-center gap-2">
              <span className="size-2 rounded-full bg-accent animate-pulse" />
              {isSimulating ? "Receiving Event..." : "Simulate Phone Alert"}
            </span>
          </button>
        </div>

        {/* Demo Grid: Phone Screen + Detail Panel */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
          {/* Phone Frame Container */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <TerminalReveal className="w-full max-w-[440px]">
              <TerminalNotch top={{ size: 0.5, from: 1, to: -1 }} depth={10} radius={12} cornerRadius={16} className="w-full">
                <div className="w-full rounded-[var(--radius-card)] border border-deep-foreground/20 bg-deep-foreground/5 p-4 backdrop-blur-md overflow-hidden relative">
                  {/* Phone Notch */}
                  <div className="mx-auto w-32 h-5 bg-deep rounded-full mb-3 flex items-center justify-between px-3 z-20 relative border border-deep-foreground/20">
                    <span className="size-1.5 rounded-full bg-accent animate-pulse" />
                    <span className="text-[10px] font-mono text-deep-foreground/60">HOSTLINE OS</span>
                    <span className="size-1.5 rounded-full bg-deep-foreground/20" />
                  </div>

                  {/* Status Header */}
                  <div className="flex items-center justify-between px-3 pb-2 text-[length:var(--text-label)] font-mono text-deep-foreground/60 border-b border-deep-foreground/15">
                    <span>9:41 AM</span>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-accent/20 text-accent px-1.5 py-0.5 text-[10px] font-semibold">5G</span>
                      <span>100%</span>
                    </div>
                  </div>

                  {/* Screen Body */}
                  <div className="bg-deep/80 min-h-[460px] max-h-[520px] overflow-y-auto p-3 space-y-3 rounded-b-xl">
                    <div className="flex items-center justify-between px-1 py-1">
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-widest text-deep-foreground/50">Owner Live Feed</p>
                        <p className="text-[length:var(--text-small)] font-mono font-semibold text-deep-foreground">Property Dispatches</p>
                      </div>
                      <span className="text-[10px] font-mono bg-accent/20 text-accent border border-accent/30 px-2.5 py-0.5 rounded-full flex items-center gap-1 font-semibold">
                        <span className="size-1.5 rounded-full bg-accent animate-pulse" />
                        LIVE DISPATCH
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {filtered.map((item) => {
                        const isSelected = selectedNotif?.id === item.id;
                        return (
                          <motion.div
                            key={item.id}
                            initial={reduce ? false : { opacity: 0, y: -12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.3 }}
                            onClick={() => setSelectedNotif(item)}
                            className={`cursor-pointer rounded-xl p-3.5 transition-colors border ${
                              isSelected
                                ? "bg-deep-foreground/15 border-accent text-deep-foreground shadow-md"
                                : "bg-deep-foreground/5 border-deep-foreground/10 hover:bg-deep-foreground/10"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div className="text-xl shrink-0 p-1 bg-deep-foreground/10 rounded-md">
                                {item.icon}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2 mb-1">
                                  <h4 className="text-[length:var(--text-small)] font-mono font-semibold text-deep-foreground truncate">{item.title}</h4>
                                  <span className="text-[10px] font-mono text-deep-foreground/50 shrink-0">{item.time}</span>
                                </div>
                                <p className="text-[11px] font-mono text-deep-foreground/60 truncate mb-1">{item.subtitle}</p>
                                <p className="text-[length:var(--text-label)] text-deep-foreground/80 leading-relaxed line-clamp-2">{item.detail}</p>

                                <div className="mt-2.5 flex items-center justify-between gap-2 pt-2 border-t border-deep-foreground/15">
                                  <span className="text-[10px] font-mono bg-accent/20 text-accent font-semibold px-2 py-0.5 rounded uppercase tracking-wider">
                                    {item.badge}
                                  </span>
                                  {item.vendor && (
                                    <span className="text-[10px] font-mono text-deep-foreground/60 truncate">
                                      {item.vendor}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  {/* Phone Home Bar */}
                  <div className="pt-3 pb-1 flex justify-center">
                    <div className="w-28 h-1 bg-deep-foreground/30 rounded-full" />
                  </div>
                </div>
              </TerminalNotch>
            </TerminalReveal>
          </div>

          {/* Details & Business Specs Panel */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="kit-card p-6 rounded-[var(--radius-card)] bg-deep-foreground/5 border border-deep-foreground/15 text-deep-foreground">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-deep-foreground/15">
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-deep-foreground/60">Dispatch Event Record</span>
                <span className="text-[10px] font-mono bg-accent text-accent-foreground font-semibold px-2 py-0.5 rounded uppercase">
                  {selectedNotif?.badge ?? "Selected Event"}
                </span>
              </div>

              {selectedNotif ? (
                <div className="mt-4 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl p-2 bg-accent/15 rounded-lg">
                      {selectedNotif.icon}
                    </div>
                    <div>
                      <h4 className="text-[length:var(--text-h3)] font-mono font-normal leading-tight">{selectedNotif.title}</h4>
                      <p className="text-[length:var(--text-label)] font-mono text-deep-foreground/60">{selectedNotif.subtitle}</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-deep-foreground/15 bg-deep-foreground/5 p-4 text-[length:var(--text-small)] leading-relaxed space-y-2">
                    <p className="text-deep-foreground/90">{selectedNotif.detail}</p>
                    {selectedNotif.vendor && (
                      <div className="pt-2 border-t border-deep-foreground/15 flex items-center justify-between text-[11px] font-mono">
                        <span className="text-deep-foreground/60">Routed Partner:</span>
                        <span className="text-accent font-semibold">{selectedNotif.vendor}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-deep-foreground/60">
                    <span>Received: {selectedNotif.time}</span>
                    <span>Status: Verified & Dispatched</span>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-[length:var(--text-small)] text-deep-foreground/60">Select a notification on the phone feed to view dispatch records.</p>
              )}
            </div>

            <div className="kit-card p-6 rounded-[var(--radius-card)] bg-deep-foreground/5 border border-deep-foreground/15 text-deep-foreground space-y-4">
              <h3 className="text-[length:var(--text-h3)] font-heading font-normal tracking-tight text-deep-foreground flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded bg-accent text-accent-foreground font-mono font-bold text-xs">24%</span>
                How Our Routing Model Works
              </h3>

              <div className="space-y-3 text-[length:var(--text-small)] leading-relaxed text-deep-foreground/75">
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 shrink-0 size-1.5 rounded-full bg-accent" />
                  <p><strong className="text-deep-foreground font-medium">Vetted Local Contractors:</strong> We don't use slow internal staff. We route your property to top local housekeepers, certified plumbers, electricians, and handymen.</p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1.5 shrink-0 size-1.5 rounded-full bg-accent" />
                  <p><strong className="text-deep-foreground font-medium">We Do All The Work:</strong> Hostline coordinates scheduling, quality control inspections, keyless guest check-ins, and 24/7 guest communications.</p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1.5 shrink-0 size-1.5 rounded-full bg-accent" />
                  <p><strong className="text-deep-foreground font-medium">Transparent 24% Commission:</strong> We take a simple 24% cut of rental earnings paid by the property owner. No hidden fees or surprise markups.</p>
                </div>
              </div>

              <div className="pt-4 border-t border-deep-foreground/15 flex items-center justify-between">
                <span className="font-mono text-[length:var(--text-label)] uppercase text-deep-foreground/60">Automate your residence</span>
                <a href="#contact" className="btn-secondary min-h-[2.5rem] px-4 text-[length:var(--text-small)] bg-background text-foreground hover:text-accent">
                  <p className="btn-label">Get Started</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
