import { BookOpen, Heart, Megaphone, Star, Trophy, Users } from "lucide-react";
import { useEffect, useRef } from "react";

const programs = [
  {
    icon: BookOpen,
    title: "Life Skills Training",
    description:
      "Equipping youth with practical skills for independent, purposeful living.",
    color: "oklch(var(--primary))",
  },
  {
    icon: Megaphone,
    title: "School & Community Awareness Campaigns",
    description:
      "Bringing drug prevention education to schools and communities across Uganda.",
    color: "oklch(var(--accent))",
  },
  {
    icon: Users,
    title: "Peer Education Programs",
    description:
      "Training youth advocates to share prevention messages with their peers.",
    color: "oklch(0.55 0.16 230)",
  },
  {
    icon: Star,
    title: "Youth Empowerment Workshops",
    description:
      "Interactive workshops building confidence, leadership, and future vision.",
    color: "oklch(0.58 0.18 60)",
  },
  {
    icon: Trophy,
    title: "Sports & Talent Development",
    description:
      "Channeling youth energy into sports, arts, and positive talent expression.",
    color: "oklch(0.55 0.18 10)",
  },
  {
    icon: Heart,
    title: "Aftercare & Recovery Support Groups",
    description:
      "Ongoing community circles for those rebuilding their lives after recovery.",
    color: "oklch(0.52 0.16 170)",
  },
];

export default function Programs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll(".animate-on-enter");
            for (const [i, el] of [...els].entries()) {
              setTimeout(() => el.classList.add("entered"), i * 80);
            }
          }
        }
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="programs"
      ref={sectionRef}
      data-ocid="programs.section"
      className="py-20 md:py-28 bg-section-blue"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="animate-on-enter mb-3">
            <span className="text-label">Additional Programs</span>
          </div>
          <div className="animate-on-enter">
            <h2 className="text-h2 text-foreground mb-4">
              Building a <span className="gold-text">Stronger</span> Community
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Beyond core services, we run six community initiatives that reach
              youth, families, and schools throughout Uganda.
            </p>
          </div>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
          data-ocid="programs.grid"
        >
          {programs.map((program, i) => {
            const Icon = program.icon;
            return (
              <div
                key={program.title}
                className="animate-on-enter bg-card rounded-2xl p-6 border border-border shadow-subtle card-hover"
                style={{ transitionDelay: `${i * 80}ms` }}
                data-ocid={`programs.item.${i + 1}`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    backgroundColor: `${program.color.replace(")", " / 0.12)")}`,
                  }}
                >
                  <Icon size={24} style={{ color: program.color }} />
                </div>
                <h3 className="font-display font-semibold text-foreground text-lg mb-2 leading-snug">
                  {program.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {program.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
