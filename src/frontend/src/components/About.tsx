import { Eye, Heart, Target } from "lucide-react";
import { useEffect, useRef } from "react";

export default function About() {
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
      id="about"
      ref={sectionRef}
      data-ocid="about.section"
      className="py-20 md:py-28 bg-section-green"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <div className="animate-on-enter mb-3">
              <span className="text-label">Who We Are</span>
            </div>
            <div className="animate-on-enter mb-6">
              <h2 className="text-h2 text-foreground">
                A Foundation Built on <span className="emerald-text">Hope</span>{" "}
                & <span className="gold-text">Action</span>
              </h2>
            </div>
            <div className="animate-on-enter mb-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Ray of Hope Youth Foundation is a youth-centered initiative
                committed to preventing substance abuse, rehabilitating affected
                youth, and empowering the next generation through mentorship,
                life skills, and community support.
              </p>
            </div>
            <div className="animate-on-enter">
              <p className="text-base text-muted-foreground leading-relaxed">
                We believe that every young person deserves a second chance and
                a clear path forward. Through evidence-based programs and
                compassionate care, we walk alongside Uganda's youth from crisis
                to confidence.
              </p>
            </div>
          </div>

          {/* Right: Vision & Mission cards */}
          <div className="space-y-4">
            {[
              {
                icon: Eye,
                title: "Our Vision",
                text: "A Uganda where every young person lives free from substance abuse — empowered with purpose, resilience, and hope for the future.",
                color: "oklch(var(--primary))",
              },
              {
                icon: Target,
                title: "Our Mission",
                text: "To prevent drug abuse among youth, rehabilitate those affected, and build a generation of responsible, empowered citizens through holistic support programs.",
                color: "oklch(var(--accent))",
              },
              {
                icon: Heart,
                title: "Our Values",
                text: "Compassion, dignity, community, and perseverance guide every interaction — from the first counseling session to full reintegration into society.",
                color: "oklch(0.55 0.16 230)",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="animate-on-enter bg-card rounded-2xl p-6 shadow-subtle border border-border card-hover"
                  style={{ transitionDelay: `${i * 100}ms` }}
                  data-ocid={`about.value_card.${i + 1}`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        backgroundColor: `${item.color.replace(")", " / 0.12)")}`,
                      }}
                    >
                      <Icon size={20} style={{ color: item.color }} />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
