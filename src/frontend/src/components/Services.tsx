import {
  ChevronDown,
  ClipboardList,
  Heart,
  Mountain,
  RefreshCw,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    id: 1,
    icon: Users,
    title: "Mentorship Programs",
    short:
      "One-on-one and group mentorship connecting youth with positive role models.",
    details: [
      "One-on-one and group mentorship sessions with trained mentors",
      "Role model engagement and peer mentorship networks",
      "Goal setting, personal growth, and leadership development",
      "Regular progress tracking and personalized guidance plans",
    ],
    color: "oklch(var(--primary))",
  },
  {
    id: 2,
    icon: Heart,
    title: "Counseling & Guidance",
    short:
      "Professional, confidential counseling for mental health and emotional healing.",
    details: [
      "Professional and confidential individual counseling sessions",
      "Mental health support and emotional healing pathways",
      "Family counseling and reintegration support programs",
      "Trauma-informed care by qualified professionals",
    ],
    color: "oklch(0.55 0.18 10)",
  },
  {
    id: 3,
    icon: ClipboardList,
    title: "Drug Testing & Health Check-Ups",
    short:
      "Early detection and intervention through routine health and drug screenings.",
    details: [
      "Routine and random drug screening with confidential results",
      "Early detection and intervention programs",
      "General health assessments and referrals to specialists",
      "Nutritional guidance and wellness support",
    ],
    color: "oklch(0.55 0.16 230)",
  },
  {
    id: 4,
    icon: RefreshCw,
    title: "Rehabilitation Services",
    short:
      "Structured recovery programs guiding youth from dependency to reintegration.",
    details: [
      "Structured recovery programs tailored to individual needs",
      "Detox support and behavioral therapy",
      "Reintegration into society and long-term follow-up support",
      "Vocational training and life skills development during recovery",
    ],
    color: "oklch(0.55 0.16 150)",
  },
  {
    id: 5,
    icon: Mountain,
    title: "Disciplinary & Reform Camps",
    short:
      "Character-building camps focused on discipline, resilience, and responsibility.",
    details: [
      "Structured camps focused on behavior change and discipline",
      "Responsibility, resilience, and teamwork training",
      "Outdoor activities and character-building challenges",
      "Positive community bonds and ongoing alumni network",
    ],
    color: "oklch(var(--accent))",
  },
];

export default function Services() {
  const [openId, setOpenId] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll(".animate-on-enter");
            for (const [i, el] of [...els].entries()) {
              setTimeout(() => el.classList.add("entered"), i * 100);
            }
          }
        }
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const toggle = (id: number) => setOpenId(openId === id ? null : id);

  return (
    <section
      id="services"
      ref={sectionRef}
      data-ocid="services.section"
      className="py-20 md:py-28 bg-background"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="animate-on-enter mb-3">
            <span className="text-label">Core Services</span>
          </div>
          <div className="animate-on-enter">
            <h2 className="text-h2 text-foreground mb-4">
              How We <span className="emerald-text">Support</span> Uganda&#39;s
              Youth
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Five comprehensive programs designed to meet young people at every
              stage of their journey — from prevention to full recovery.
            </p>
          </div>
        </div>

        <div className="space-y-3" data-ocid="services.accordion_list">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isOpen = openId === service.id;
            return (
              <div
                key={service.id}
                className="animate-on-enter bg-card rounded-2xl border border-border overflow-hidden shadow-subtle card-hover"
                style={{ transitionDelay: `${index * 80}ms` }}
                data-ocid={`services.item.${index + 1}`}
              >
                <button
                  type="button"
                  onClick={() => toggle(service.id)}
                  className="w-full flex items-center gap-4 p-5 md:p-6 text-left"
                  aria-expanded={isOpen}
                  data-ocid={`services.toggle.${index + 1}`}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: `${service.color.replace(")", " / 0.12)")}`,
                    }}
                  >
                    <Icon size={22} style={{ color: service.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-foreground text-lg leading-snug">
                      {service.title}
                    </h3>
                    {!isOpen && (
                      <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">
                        {service.short}
                      </p>
                    )}
                  </div>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-4 mt-4">
                      {service.short}
                    </p>
                    <ul className="space-y-2.5">
                      {service.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-3">
                          <div
                            className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{
                              backgroundColor: `${service.color.replace(")", " / 0.15)")}`,
                            }}
                          >
                            <div
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: service.color }}
                            />
                          </div>
                          <span className="text-sm text-foreground leading-relaxed">
                            {detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
