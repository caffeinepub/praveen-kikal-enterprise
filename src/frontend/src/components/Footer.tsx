import { Heart } from "lucide-react";
import { SiInstagram, SiLinkedin, SiX, SiYoutube } from "react-icons/si";

const footerLinks = {
  Resources: [
    { label: "Free Webinar", href: "#" },
    { label: "E-Book Library", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Case Studies", href: "#" },
  ],
  Company: [
    { label: "About Praveen", href: "#" },
    { label: "Courses", href: "#courses" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Refund Policy", href: "#" },
  ],
};

const socialLinks = [
  { icon: SiInstagram, href: "#", label: "Instagram" },
  { icon: SiLinkedin, href: "#", label: "LinkedIn" },
  { icon: SiYoutube, href: "#", label: "YouTube" },
  { icon: SiX, href: "#", label: "X (Twitter)" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative pt-16 pb-8 px-6 lg:px-12"
      style={{
        borderTop: "1px solid rgba(214,177,94,0.12)",
        background: "rgba(5,7,12,0.95)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand column */}
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-navy-900 font-display font-bold"
                style={{
                  background:
                    "linear-gradient(135deg, #D6B15E 0%, #C9A24A 100%)",
                  color: "#111827",
                  boxShadow: "0 0 20px rgba(214,177,94,0.3)",
                }}
              >
                PK
              </div>
              <div>
                <div className="font-display font-bold text-white">
                  Praveen Kikal
                </div>
                <div className="text-xs" style={{ color: "#D6B15E" }}>
                  Enterprise
                </div>
              </div>
            </div>

            <p
              className="text-sm leading-relaxed mb-6 max-w-xs"
              style={{ color: "#8D97A6" }}
            >
              Empowering India's next generation of high-income professionals
              through world-class coaching and proven frameworks.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{
                    background: "rgba(214,177,94,0.1)",
                    border: "1px solid rgba(214,177,94,0.2)",
                    color: "#B8C0CC",
                  }}
                  data-ocid="footer.link"
                >
                  <social.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                className="font-semibold text-sm uppercase tracking-wider mb-5"
                style={{ color: "#D6B15E" }}
              >
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith("#") && link.href.length > 1) {
                          e.preventDefault();
                          const el = document.querySelector(link.href);
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="text-sm transition-colors hover:text-white"
                      style={{ color: "#8D97A6" }}
                      data-ocid="footer.link"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ borderColor: "rgba(255,255,255,0.06)", color: "#8D97A6" }}
        >
          <p>© {year} Praveen Kikal Enterprise. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with{" "}
            <Heart size={12} className="text-red-400" fill="currentColor" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              style={{ color: "#D6B15E" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
