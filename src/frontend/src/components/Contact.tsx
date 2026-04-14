import { Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useRef } from "react";

export default function Contact() {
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
      id="contact"
      ref={sectionRef}
      data-ocid="contact.section"
      className="py-20 md:py-28 bg-contact-gradient"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <div className="animate-on-enter mb-3">
          <span
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: "oklch(var(--accent))" }}
          >
            Get In Touch
          </span>
        </div>
        <div className="animate-on-enter mb-6">
          <h2 className="text-h2 mb-4" style={{ color: "white" }}>
            Ready to Make a{" "}
            <span style={{ color: "oklch(var(--accent))" }}>Difference?</span>
          </h2>
          <p
            className="text-lg leading-relaxed max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            Join us in building a drug-free future for Uganda&#39;s youth.
            Whether you&#39;re a young person seeking help, a family looking for
            support, or a partner wanting to collaborate — we&#39;re here.
          </p>
        </div>

        {/* Contact cards */}
        <div className="animate-on-enter grid grid-cols-1 sm:grid-cols-2 gap-5 mt-10 mb-10 max-w-2xl mx-auto">
          {/* Phone */}
          <a
            href="tel:+256772468685"
            data-ocid="contact.phone_link"
            className="group flex items-center gap-4 p-5 rounded-2xl border text-left transition-smooth hover:scale-105"
            style={{
              backgroundColor: "rgba(255,255,255,0.07)",
              borderColor: "rgba(255,255,255,0.15)",
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: "oklch(var(--accent) / 0.2)" }}
            >
              <Phone size={22} style={{ color: "oklch(var(--accent))" }} />
            </div>
            <div>
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-1"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                Call Us
              </p>
              <p className="font-semibold" style={{ color: "white" }}>
                +256 772 468685
              </p>
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:rayofhopeuganda@outlook.com"
            data-ocid="contact.email_link"
            className="group flex items-center gap-4 p-5 rounded-2xl border text-left transition-smooth hover:scale-105"
            style={{
              backgroundColor: "rgba(255,255,255,0.07)",
              borderColor: "rgba(255,255,255,0.15)",
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: "oklch(0.55 0.16 230 / 0.25)" }}
            >
              <Mail size={22} style={{ color: "oklch(0.72 0.12 230)" }} />
            </div>
            <div>
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-1"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                Email Us
              </p>
              <p
                className="font-semibold text-sm break-all"
                style={{ color: "white" }}
              >
                rayofhopeuganda@outlook.com
              </p>
            </div>
          </a>
        </div>

        {/* Location */}
        <div className="animate-on-enter flex items-center justify-center gap-2 mb-10">
          <MapPin size={16} style={{ color: "rgba(255,255,255,0.5)" }} />
          <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
            Uganda, East Africa
          </span>
        </div>

        {/* CTA Button */}
        <div className="animate-on-enter">
          <a
            href="mailto:rayofhopeuganda@outlook.com"
            data-ocid="contact.primary_button"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold transition-smooth hover:scale-105 shadow-elevated"
            style={{
              backgroundColor: "oklch(var(--accent))",
              color: "oklch(var(--accent-foreground))",
            }}
          >
            <Mail size={18} />
            Reach Out Today
          </a>
        </div>
      </div>
    </section>
  );
}
