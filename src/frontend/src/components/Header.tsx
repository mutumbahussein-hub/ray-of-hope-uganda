import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Who We Are", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Programs", href: "#programs" },
  { label: "Impact", href: "#impact" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      data-ocid="header"
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-elevated border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24 md:h-32">
          {/* Logo + Name */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-4 group"
            data-ocid="header.logo_link"
          >
            <div
              className="w-20 h-20 md:w-28 md:h-28 rounded-lg overflow-hidden border-[3px] flex-shrink-0"
              style={{ borderColor: "oklch(var(--accent))" }}
            >
              <img
                src="/assets/ray_of_hope_logo.png"
                alt="Ray of Hope Youth Foundation logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p
                className={`text-xs font-bold tracking-widest uppercase leading-none transition-smooth ${isScrolled ? "text-foreground" : "text-white"}`}
              >
                Ray of Hope
              </p>
              <p
                className={`text-[10px] tracking-wide leading-tight mt-0.5 transition-smooth ${isScrolled ? "text-muted-foreground" : "text-white/70"}`}
              >
                Youth Foundation Uganda
              </p>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                data-ocid={`header.nav_${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-smooth hover:bg-primary/10 ${
                  isScrolled
                    ? "text-foreground hover:text-primary"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick("#contact")}
              data-ocid="header.cta_button"
              className="ml-2 px-5 py-2 rounded-full text-sm font-semibold transition-smooth"
              style={{
                backgroundColor: "oklch(var(--accent))",
                color: "oklch(var(--accent-foreground))",
              }}
            >
              Join Our Mission
            </button>
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className={`md:hidden p-2 rounded-lg transition-smooth ${isScrolled ? "text-foreground" : "text-white"}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            data-ocid="header.mobile_menu_toggle"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden bg-card/98 backdrop-blur-md border-t border-border shadow-elevated"
          data-ocid="header.mobile_menu"
        >
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                data-ocid={`header.mobile_nav_${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-foreground hover:bg-primary/10 hover:text-primary transition-smooth"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick("#contact")}
              data-ocid="header.mobile_cta_button"
              className="mt-2 w-full px-5 py-3 rounded-full text-sm font-semibold text-center transition-smooth"
              style={{
                backgroundColor: "oklch(var(--accent))",
                color: "oklch(var(--accent-foreground))",
              }}
            >
              Join Our Mission
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
