import { CheckCircle2, Shield, Users } from "lucide-react";
import { useEffect, useRef } from "react";

const stats = [
  {
    icon: Shield,
    symbol: "✦",
    title: "Preventing Drug Abuse",
    description:
      "Actively preventing drug abuse among Uganda's youth through education, early intervention, and community outreach.",
    color: "oklch(var(--primary))",
    highlight: "Prevention",
  },
  {
    icon: CheckCircle2,
    symbol: "✦",
    title: "Supporting Recovery",
    description:
      "Supporting recovery and second chances — giving every young person the resources they need to rebuild and thrive.",
    color: "oklch(var(--accent))",
    highlight: "Recovery",
  },
  {
    icon: Users,
    symbol: "✦",
    title: "Building Citizens",
    description:
      "Building responsible, empowered citizens who contribute positively to their families and communities across Uganda.",
    color: "oklch(0.55 0.16 230)",
    highlight: "Empowerment",
  },
];

export default function Impact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll(".animate-on-enter");
            for (const [i, el] of [...els].entries()) {
              setTimeout(() => el.classList.add("entered"), i * 150);
            }
          }
        }
      },
      { threshold: 0.15 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="impact"
      ref={sectionRef}
      data-ocid="impact.section"
      className="py-20 md:py-28 bg-section-green"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="animate-on-enter mb-3">
            <span className="text-label">Our Impact</span>
          </div>
          <div className="animate-on-enter">
            <h2 className="text-h2 text-foreground mb-4">
              Transforming Lives,{" "}
              <span className="emerald-text">One Youth at a Time</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every program we run creates lasting change. Here&#39;s the
              difference we&#39;re making across Uganda.
            </p>
          </div>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          data-ocid="impact.stats_grid"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className="animate-on-enter bg-card rounded-2xl p-8 border border-border shadow-elevated text-center card-hover relative overflow-hidden"
                style={{ transitionDelay: `${i * 150}ms` }}
                data-ocid={`impact.stat_card.${i + 1}`}
              >
                {/* Decorative background */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-bl-full opacity-5"
                  style={{ backgroundColor: stat.color }}
                />

                {/* Icon circle */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{
                    backgroundColor: `${stat.color.replace(")", " / 0.12)")}`,
                  }}
                >
                  <Icon size={28} style={{ color: stat.color }} />
                </div>

                {/* Large decorative symbol */}
                <div
                  className="text-5xl font-display font-bold mb-3 leading-none"
                  style={{ color: stat.color }}
                >
                  {stat.symbol}
                </div>

                {/* Label badge */}
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-3"
                  style={{
                    backgroundColor: `${stat.color.replace(")", " / 0.1)")}`,
                    color: stat.color,
                  }}
                >
                  {stat.highlight}
                </div>

                <h3 className="font-display font-bold text-xl text-foreground mb-3">
                  {stat.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional impact statement */}
        <div className="animate-on-enter mt-12 text-center">
          <div
            className="inline-block px-8 py-5 rounded-2xl border"
            style={{
              backgroundColor: "oklch(var(--primary) / 0.06)",
              borderColor: "oklch(var(--primary) / 0.2)",
            }}
          >
            <p className="text-base md:text-lg font-semibold text-foreground">
              &ldquo;Together, we are building a drug-free generation — one
              young life at a time.&rdquo;
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Ray of Hope Youth Foundation, Uganda
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
