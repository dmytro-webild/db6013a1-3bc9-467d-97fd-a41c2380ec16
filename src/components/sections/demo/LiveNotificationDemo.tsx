import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import FluidPanel from "@/components/kit/FluidPanel";
import { Bell, Wrench, Sparkles, DollarSign, Shield, Thermometer } from "lucide-react";

type NotificationItem = {
  id: string;
  type: "security" | "maintenance" | "cleaning" | "revenue" | "hvac";
  title: string;
  subtitle: string;
  detail: string;
  time: string;
  vendor?: string;
  badge: string;
  icon: "bell" | "wrench" | "sparkles" | "dollar" | "shield" | "thermometer";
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
    icon: "bell",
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
    icon: "wrench",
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
    icon: "sparkles",
  },
  {
    id: "notif-4",
    type: "revenue",
    title: "Rental Payout Generated",
    subtitle: "Booking #HL-8942 Payout",
    detail: "Gross booking: $1,850. Hostline 24% full-service routing fee: $444. Net payout to owner: $1,406.",
    time: "2h ago",
    badge: "24% Fee Applied",
    icon: "dollar",
  },
  {
    id: "notif-5",
    type: "hvac",
    title: "Thermostat Climate Adjusted",
    subtitle: "Eco Smart Sensor",
    detail: "Nest Thermostat adjusted to pre-arrival cooling target (71°F). All windows and doors secured.",
    time: "4h ago",
    badge: "Smart HVAC",
    icon: "thermometer",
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
    icon: "shield",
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
    icon: "wrench",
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
    icon: "sparkles",
  },
];

export default function LiveNotificationDemo() {
  const reduce = useReducedMotion();
  const { ease } = useKitMotion();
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

  const getIcon = (icon: NotificationItem["icon"]) => {
    switch (icon) {
      case "bell":
        return <Bell size={16} />;
      case "wrench":
        return <Wrench size={16} />;
      case "sparkles":
        return <Sparkles size={16} />;
      case "dollar":
        return <DollarSign size={16} />;
      case "thermometer":
        return <Thermometer size={16} />;
      default:
        return <Shield size={16} />;
    }
  };

  return (
    <section id="live-demo" aria-label="Live Owner Phone Notifications Demo" className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Header Block */}
        <div className="max-w-[44rem]">
          <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-[length:var(--text-small)] text-foreground/85">
            <Sparkles size={12} fill="currentColor" aria-hidden="true" />
            <p className="text-[length:var(--text-small)]">Live Owner Screen Demo</p>
          </div>
          <MutedAccentTitle
            as="h2"
            text="Real-Time Phone Alerts."
            muted="100% Operational Hands-Off."
            className="mt-5 text-[length:var(--text-h1)]"
          />
          <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
            Hostline routes your home to top-rated local cleaners, handymen, and repair technicians. For a simple{" "}
            <strong className="font-semibold text-foreground">24% cut</strong> of rental income, we manage all the work while sending real-time updates directly to your phone.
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
                className={`rounded-full px-4 py-1.5 text-[length:var(--text-small)] font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-muted"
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
            <span className="size-2 rounded-full bg-accent animate-pulse" />
            {isSimulating ? "Receiving Event..." : "Simulate Phone Alert"}
          </button>
        </div>

        {/* Demo Grid: Phone Screen + Detail Panel */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
          {/* Phone Frame Container */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="w-full max-w-[420px] rounded-[2.25rem] border border-border bg-card p-4 shadow-2xl overflow-hidden relative">
              {/* Phone Notch */}
              <div className="mx-auto w-32 h-5 bg-background rounded-full mb-3 flex items-center justify-between px-3 z-20 relative border border-border/50">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono text-muted-foreground">HOSTLINE OS</span>
                <span className="size-1.5 rounded-full bg-muted" />
              </div>

              {/* Status Header */}
              <div className="flex items-center justify-between px-4 pb-2 text-[length:var(--text-label)] font-mono text-muted-foreground border-b border-border/60">
                <span>9:41 AM</span>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-muted px-1.5 py-0.5 text-[10px]">5G</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Screen Body */}
              <div className="bg-background/90 min-h-[460px] max-h-[520px] overflow-y-auto p-3 space-y-3">
                <div className="flex items-center justify-between px-1 py-1">
                  <div>
                    <p className="text-[10px] font-mono uppercase text-muted-foreground">Owner Live Feed</p>
                    <p className="text-[length:var(--text-small)] font-medium text-foreground">Property Alerts</p>
                  </div>
                  <span className="text-[10px] font-mono bg-accent/15 text-accent border border-accent/30 px-2 py-0.5 rounded-full flex items-center gap-1">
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
                        transition={{ duration: 0.3, ease }}
                        onClick={() => setSelectedNotif(item)}
                        className={`cursor-pointer rounded-xl p-3.5 transition-colors border ${
                          isSelected
                            ? "bg-muted border-accent text-foreground shadow-md"
                            : "bg-card/70 border-border hover:bg-muted/60"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-accent/15 text-accent shrink-0">
                            {getIcon(item.icon)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <h4 className="text-[length:var(--text-small)] font-medium text-foreground truncate">{item.title}</h4>
                              <span className="text-[10px] font-mono text-muted-foreground shrink-0">{item.time}</span>
                            </div>
                            <p className="text-[11px] font-mono text-muted-foreground truncate mb-1">{item.subtitle}</p>
                            <p className="text-[length:var(--text-label)] text-muted-foreground leading-relaxed line-clamp-2">{item.detail}</p>

                            <div className="mt-2.5 flex items-center justify-between gap-2 pt-2 border-t border-border/50">
                              <span className="text-[10px] font-mono bg-accent/20 text-accent px-2 py-0.5 rounded">
                                {item.badge}
                              </span>
                              {item.vendor && (
                                <span className="text-[10px] text-muted-foreground truncate">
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
              <div className="pt-3 pb-1 flex justify-center bg-card">
                <div className="w-28 h-1 bg-muted-foreground/30 rounded-full" />
              </div>
            </div>
          </div>

          {/* Details & Business Specs Panel */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <FluidPanel seed={12} className="kit-card p-6 rounded-[var(--radius-card)] border border-border">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-border">
                <span className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Notification Detail</span>
                <span className="text-[10px] font-mono bg-accent text-accent-foreground px-2 py-0.5 rounded">
                  {selectedNotif?.badge ?? "Selected Event"}
                </span>
              </div>

              {selectedNotif ? (
                <div className="mt-4 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-accent/20 text-accent">
                      {getIcon(selectedNotif.icon)}
                    </div>
                    <div>
                      <h4 className="text-[length:var(--text-h3)] font-medium leading-tight">{selectedNotif.title}</h4>
                      <p className="text-[length:var(--text-label)] font-mono text-muted-foreground">{selectedNotif.subtitle}</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-card/60 p-4 text-[length:var(--text-small)] leading-relaxed space-y-2">
                    <p className="text-foreground">{selectedNotif.detail}</p>
                    {selectedNotif.vendor && (
                      <div className="pt-2 border-t border-border flex items-center justify-between text-[11px] font-mono">
                        <span className="text-muted-foreground">Routed Partner:</span>
                        <span className="text-accent font-semibold">{selectedNotif.vendor}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                    <span>Received: {selectedNotif.time}</span>
                    <span>Status: Verified & Dispatched</span>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-[length:var(--text-small)] text-muted-foreground">Select a notification on the phone feed to view dispatch records.</p>
              )}
            </FluidPanel>

            <div className="kit-card p-6 rounded-[var(--radius-card)] border border-border space-y-4">
              <h3 className="text-[length:var(--text-h3)] font-medium tracking-tight text-foreground flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-full bg-accent text-accent-foreground font-mono text-[11px]">24%</span>
                How Our Routing Model Works
              </h3>

              <div className="space-y-3 text-[length:var(--text-small)] leading-relaxed text-muted-foreground">
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 shrink-0 size-1.5 rounded-full bg-accent" />
                  <p><strong className="text-foreground font-medium">Vetted Local Contractors:</strong> We don't use slow internal staff. We route your property to top local housekeepers, certified plumbers, electricians, and handymen.</p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1.5 shrink-0 size-1.5 rounded-full bg-accent" />
                  <p><strong className="text-foreground font-medium">We Do All The Work:</strong> Hostline coordinates scheduling, quality control inspections, keyless guest check-ins, and 24/7 guest communications.</p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1.5 shrink-0 size-1.5 rounded-full bg-accent" />
                  <p><strong className="text-foreground font-medium">Transparent 24% Commission:</strong> We take a simple 24% cut of rental earnings paid by the property owner. No hidden fees or surprise markups.</p>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">Automate your residence</span>
                <a href="#contact" className="btn-secondary text-[length:var(--text-small)]">
                  Get Started
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
