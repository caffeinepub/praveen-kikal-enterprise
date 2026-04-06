import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Courses", href: "#courses" },
  { label: "Mentorship", href: "#progress" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "About", href: "#contact" },
  { label: "Blog", href: "#" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    if (href === "#") return;
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-900/95 backdrop-blur-md shadow-cinematic border-b border-gold-muted"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 group"
          data-ocid="nav.link"
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-navy-900 font-display font-bold text-sm gold-glow transition-all group-hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #D6B15E 0%, #C9A24A 100%)",
            }}
          >
            PK
          </div>
          <span className="text-white font-display font-semibold text-sm hidden sm:block leading-tight">
            Praveen Kikal
            <br />
            <span className="text-xs font-normal" style={{ color: "#D6B15E" }}>
              Enterprise
            </span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200 font-medium tracking-wide"
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            type="button"
            onClick={() => scrollTo("#contact")}
            className="text-sm text-gray-300 hover:text-white transition-colors"
            data-ocid="nav.link"
          >
            Contact Us
          </button>
          <Button
            type="button"
            onClick={() => scrollTo("#courses")}
            className="rounded-full px-6 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #D6B15E 0%, #C9A24A 100%)",
              color: "#111827",
              boxShadow: "0 0 20px rgba(214,177,94,0.35)",
            }}
            data-ocid="nav.primary_button"
          >
            Enroll Now
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="lg:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden"
            style={{
              background: "rgba(11,18,32,0.98)",
              backdropFilter: "blur(20px)",
            }}
          >
            <div className="px-6 py-4 flex flex-col gap-4 border-t border-gold-muted">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="text-left text-gray-300 hover:text-white py-2 text-base font-medium transition-colors"
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              ))}
              <Button
                type="button"
                onClick={() => scrollTo("#courses")}
                className="rounded-full w-full font-semibold mt-2"
                style={{
                  background:
                    "linear-gradient(135deg, #D6B15E 0%, #C9A24A 100%)",
                  color: "#111827",
                }}
                data-ocid="nav.primary_button"
              >
                Enroll Now
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
