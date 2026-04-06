import { ArrowRight, Play, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

const studentImages = [
  "/assets/generated/testimonial-sarah.dim_200x200.jpg",
  "/assets/generated/testimonial-rahul.dim_200x200.jpg",
  "/assets/generated/testimonial-anita.dim_200x200.jpg",
];

const barHeights = [
  { id: "bar-a", h: 40 },
  { id: "bar-b", h: 60 },
  { id: "bar-c", h: 45 },
  { id: "bar-d", h: 70 },
  { id: "bar-e", h: 55 },
  { id: "bar-f", h: 80 },
  { id: "bar-g", h: 75 },
  { id: "bar-h", h: 90 },
  { id: "bar-i", h: 85 },
  { id: "bar-j", h: 100 },
];

export default function HeroSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundImage: "url('/assets/generated/hero-bg.dim_1920x1080.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(11,18,32,0.88) 0%, rgba(5,7,12,0.92) 100%)",
        }}
      />

      {/* Decorative wave lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full opacity-5"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          role="presentation"
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M -200 ${200 + i * 180} Q 480 ${100 + i * 180} 960 ${
                250 + i * 180
              } T 2120 ${200 + i * 180}`}
              fill="none"
              stroke="#D6B15E"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <span
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
                style={{
                  background: "rgba(214,177,94,0.12)",
                  border: "1px solid rgba(214,177,94,0.3)",
                  color: "#D6B15E",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse-gold"
                  style={{ background: "#D6B15E" }}
                />
                India's #1 High-Income Skills Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display font-extrabold leading-[1.05] mb-6"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
            >
              <span className="text-white block">MASTER</span>
              <span
                className="block gold-text-glow"
                style={{ color: "#D6B15E" }}
              >
                HIGH-INCOME
              </span>
              <span className="text-white block">SKILLS</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-base lg:text-lg leading-relaxed mb-8 max-w-md"
              style={{ color: "#B8C0CC" }}
            >
              Transform your skills into sustainable income streams. Join
              thousands of students who have built 6-figure careers through our
              proven coaching framework.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <button
                type="button"
                onClick={() => scrollTo("#courses")}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105 hover:brightness-110"
                style={{
                  background:
                    "linear-gradient(135deg, #D6B15E 0%, #C9A24A 100%)",
                  color: "#111827",
                  boxShadow:
                    "0 0 30px rgba(214,177,94,0.4), 0 8px 24px rgba(0,0,0,0.3)",
                }}
                data-ocid="hero.primary_button"
              >
                Enroll Now
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-full font-semibold text-sm transition-all duration-300 hover:bg-white/10 border"
                style={{
                  borderColor: "rgba(255,255,255,0.15)",
                  color: "#F2F5FA",
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(8px)",
                }}
                data-ocid="hero.secondary_button"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(214,177,94,0.2)",
                    border: "1px solid rgba(214,177,94,0.4)",
                  }}
                >
                  <Play size={12} fill="#D6B15E" style={{ color: "#D6B15E" }} />
                </div>
                Watch Free Preview
              </button>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.75 }}
              className="flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {studentImages.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt="student"
                    className="w-8 h-8 rounded-full object-cover border-2"
                    style={{ borderColor: "#0B1220" }}
                  />
                ))}
              </div>
              <div>
                <div className="text-white text-sm font-semibold">
                  5,000+ Students Enrolled
                </div>
                <div className="text-xs" style={{ color: "#B8C0CC" }}>
                  ⭐⭐⭐⭐⭐ 4.9 Average Rating
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Coach image + floating chart */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="relative flex justify-center"
          >
            {/* Coach card */}
            <div
              className="relative rounded-2xl overflow-hidden animate-float"
              style={{
                maxWidth: 420,
                width: "100%",
                background: "rgba(42,52,68,0.4)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(214,177,94,0.2)",
                boxShadow: "0 25px 80px rgba(0,0,0,0.6)",
              }}
            >
              <img
                src="/assets/generated/hero-coach.dim_800x1000.png"
                alt="Praveen Kikal - Business Coach"
                className="w-full object-cover"
                style={{ maxHeight: 480 }}
              />

              {/* Floating analytics HUD */}
              <div
                className="absolute bottom-4 left-4 right-4 rounded-xl p-4"
                style={{
                  background: "rgba(11,18,32,0.88)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(214,177,94,0.25)",
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-xs font-semibold"
                    style={{ color: "#B8C0CC" }}
                  >
                    Student Growth
                  </span>
                  <span
                    className="text-xs font-bold flex items-center gap-1"
                    style={{ color: "#D6B15E" }}
                  >
                    <TrendingUp size={12} /> +24.8% ROI
                  </span>
                </div>

                {/* Mini bar chart */}
                <div className="flex items-end gap-1 h-10">
                  {barHeights.map((bar, idx) => (
                    <div
                      key={bar.id}
                      className="flex-1 rounded-sm transition-all"
                      style={{
                        height: `${bar.h}%`,
                        background:
                          idx === 9
                            ? "linear-gradient(180deg, #D6B15E, #C9A24A)"
                            : `rgba(214,177,94,${0.2 + (idx / 10) * 0.5})`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Floating stat badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="absolute -top-4 -right-4 lg:-right-8 rounded-xl px-4 py-3"
              style={{
                background: "rgba(11,18,32,0.9)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(214,177,94,0.3)",
                boxShadow: "0 0 20px rgba(214,177,94,0.2)",
              }}
            >
              <div className="text-xs" style={{ color: "#B8C0CC" }}>
                Avg. Income Growth
              </div>
              <div
                className="text-xl font-display font-bold"
                style={{ color: "#D6B15E" }}
              >
                ₹18 Lakhs
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #05070C)",
        }}
      />
    </section>
  );
}
