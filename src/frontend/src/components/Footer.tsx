const navLinks = [
  { label: "Who We Are", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Programs", href: "#programs" },
  { label: "Impact", href: "#impact" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      data-ocid="footer.section"
      className="py-12 md:py-16"
      style={{ backgroundColor: "oklch(0.12 0.03 155)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b"
          style={{ borderColor: "oklch(0.9 0.01 155 / 0.1)" }}
        >
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-14 h-14 rounded-lg overflow-hidden border-2 flex-shrink-0"
                style={{ borderColor: "oklch(var(--accent))" }}
              >
                <img
                  src="/assets/ray_of_hope_logo.png"
                  alt="Ray of Hope Youth Foundation"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p
                  className="text-sm font-bold tracking-wider uppercase"
                  style={{ color: "white" }}
                >
                  Ray of Hope
                </p>
                <p className="text-xs" style={{ color: "oklch(0.7 0.02 150)" }}>
                  Youth Foundation Uganda
                </p>
              </div>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "oklch(0.65 0.02 155)" }}
            >
              Guiding Ugandan Youth Towards a Brighter, Drug-Free Future through
              prevention, rehabilitation, and empowerment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "oklch(var(--accent))" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    data-ocid={`footer.nav_${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                    className="text-sm transition-smooth hover:translate-x-1 text-left"
                    style={{ color: "oklch(0.65 0.02 155)" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "oklch(var(--accent))" }}
            >
              Contact Info
            </h3>
            <div className="space-y-2">
              <a
                href="tel:+256772468685"
                data-ocid="footer.phone_link"
                className="block text-sm transition-smooth"
                style={{ color: "oklch(0.65 0.02 155)" }}
              >
                +256 772 468685
              </a>
              <a
                href="mailto:rayofhopeuganda@outlook.com"
                data-ocid="footer.email_link"
                className="block text-sm transition-smooth break-all"
                style={{ color: "oklch(0.65 0.02 155)" }}
              >
                rayofhopeuganda@outlook.com
              </a>
              <p className="text-sm" style={{ color: "oklch(0.65 0.02 155)" }}>
                Uganda, East Africa
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-xs text-center"
            style={{ color: "oklch(0.5 0.02 155)" }}
          >
            © {year} Ray of Hope Youth Foundation. All rights reserved.
          </p>
          <p
            className="text-xs text-center"
            style={{ color: "oklch(0.45 0.02 155)" }}
          >
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-smooth hover:underline"
              style={{ color: "oklch(var(--accent))" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
