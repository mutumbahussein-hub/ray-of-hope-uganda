import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (heroRef.current) {
        const els = heroRef.current.querySelectorAll(".animate-on-enter");
        for (const [i, el] of [...els].entries()) {
          setTimeout(() => el.classList.add("entered"), i * 150);
        }
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      data-ocid="hero.section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: "oklch(0.65 0.18 155)" }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full opacity-15 blur-3xl"
          style={{ backgroundColor: "oklch(0.68 0.17 68)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: "oklch(0.85 0.12 150)" }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle, oklch(0.9 0.01 150) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Logo */}
        <div className="animate-on-enter flex justify-center mb-8">
          <div className="relative">
            <div
              className="relative w-48 h-36 md:w-64 md:h-48 rounded-lg overflow-hidden border-4 shadow-elevated"
              style={{ borderColor: "oklch(var(--accent))" }}
            >
              <img
                src="/assets/ray_of_hope_logo.png"
                alt="Ray of Hope Youth Foundation"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Label */}
        <div className="animate-on-enter mb-4">
          <span
            className="text-label"
            style={{ color: "oklch(var(--accent))" }}
          >
            National Youth Initiative · Uganda
          </span>
        </div>

        {/* Foundation name */}
        <div className="animate-on-enter mb-6">
          <h1 className="text-hero text-white">
            Ray of Hope
            <span className="block" style={{ color: "oklch(var(--accent))" }}>
              Youth Foundation
            </span>
          </h1>
        </div>

        {/* Tagline */}
        <div className="animate-on-enter mb-6">
          <p className="text-xl md:text-2xl text-white/80 font-body max-w-2xl mx-auto leading-relaxed">
            Guiding Ugandan Youth Towards a Brighter,{" "}
            <span className="font-semibold text-white">Drug-Free Future</span>
          </p>
        </div>

        {/* Mission */}
        <div className="animate-on-enter mb-10">
          <p className="text-base md:text-lg text-white/65 max-w-xl mx-auto leading-relaxed">
            Empowering the next generation through mentorship, counseling,
            rehabilitation, and community support across Uganda.
          </p>
        </div>

        {/* CTAs */}
        <div className="animate-on-enter flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={scrollToAbout}
            data-ocid="hero.learn_more_button"
            className="px-8 py-4 rounded-full text-base font-semibold transition-smooth hover:scale-105 shadow-elevated"
            style={{
              backgroundColor: "oklch(var(--accent))",
              color: "oklch(var(--accent-foreground))",
            }}
          >
            Learn More
          </button>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            data-ocid="hero.join_mission_button"
            className="px-8 py-4 rounded-full text-base font-semibold border-2 text-white hover:bg-white/10 transition-smooth"
            style={{ borderColor: "oklch(0.9 0.01 150 / 0.5)" }}
          >
            Join Our Mission
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="animate-on-enter mt-16">
          <button
            type="button"
            onClick={scrollToAbout}
            data-ocid="hero.scroll_indicator"
            className="flex flex-col items-center gap-2 text-white/40 hover:text-white/70 transition-smooth mx-auto"
            aria-label="Scroll to learn more"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ChevronDown size={20} className="animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
