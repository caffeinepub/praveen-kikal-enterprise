import { BookOpen, CheckCircle, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

const learningPath = [
  {
    icon: BookOpen,
    title: "Python for Finance",
    progress: 75,
    lessons: "18/24 Lessons",
    color: "#D6B15E",
  },
  {
    icon: CheckCircle,
    title: "Sales Psychology",
    progress: 100,
    lessons: "12/12 Lessons",
    color: "#4ade80",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    progress: 40,
    lessons: "8/20 Lessons",
    color: "#60a5fa",
  },
];

// Gold line chart data points (normalized 0-100)
const chartPoints = [
  15, 22, 18, 35, 30, 48, 42, 62, 58, 75, 70, 88, 82, 95, 90, 100,
];

export default function ProgressSection() {
  const svgWidth = 400;
  const svgHeight = 120;
  const padding = 16;

  const points = chartPoints.map((y, i) => ({
    x: padding + (i / (chartPoints.length - 1)) * (svgWidth - padding * 2),
    y: svgHeight - padding - (y / 100) * (svgHeight - padding * 2),
  }));

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPoints = [
    `${points[0].x},${svgHeight - padding}`,
    ...points.map((p) => `${p.x},${p.y}`),
    `${points[points.length - 1].x},${svgHeight - padding}`,
  ].join(" ");

  return (
    <section id="progress" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{
              background: "rgba(214,177,94,0.1)",
              border: "1px solid rgba(214,177,94,0.25)",
              color: "#D6B15E",
            }}
          >
            Your Journey
          </span>
          <h2
            className="font-display font-bold"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
              color: "#F2F5FA",
            }}
          >
            Student Progress
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Learning Path Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card p-7"
          >
            <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center gap-2">
              <BookOpen size={20} style={{ color: "#D6B15E" }} />
              Your Learning Path
            </h3>

            <div className="space-y-6">
              {learningPath.map((item, i) => (
                <div key={item.title} data-ocid={`progress.item.${i + 1}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{
                          background: `${item.color}1a`,
                          border: `1px solid ${item.color}40`,
                        }}
                      >
                        <item.icon size={15} style={{ color: item.color }} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">
                          {item.title}
                        </div>
                        <div className="text-xs" style={{ color: "#8D97A6" }}>
                          {item.lessons}
                        </div>
                      </div>
                    </div>
                    <span
                      className="text-sm font-bold"
                      style={{ color: item.color }}
                    >
                      {item.progress}%
                    </span>
                  </div>
                  <div
                    className="relative h-2 rounded-full overflow-hidden"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.2,
                        delay: i * 0.15,
                        ease: "easeOut",
                      }}
                      className="absolute left-0 top-0 h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${item.color}88, ${item.color})`,
                        boxShadow: `0 0 8px ${item.color}60`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Live Performance Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="glass-card p-7"
          >
            <h3 className="font-display font-bold text-lg text-white mb-2 flex items-center gap-2">
              <TrendingUp size={20} style={{ color: "#D6B15E" }} />
              Live Performance
            </h3>
            <p className="text-xs mb-6" style={{ color: "#8D97A6" }}>
              Monthly income growth of enrolled students
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div
                className="rounded-xl p-4 text-center"
                style={{
                  background: "rgba(214,177,94,0.07)",
                  border: "1px solid rgba(214,177,94,0.15)",
                }}
              >
                <div
                  className="text-2xl font-display font-bold gold-text-glow"
                  style={{ color: "#D6B15E" }}
                >
                  +24.8%
                </div>
                <div className="text-xs mt-1" style={{ color: "#8D97A6" }}>
                  Monthly ROI
                </div>
              </div>
              <div
                className="rounded-xl p-4 text-center"
                style={{
                  background: "rgba(214,177,94,0.07)",
                  border: "1px solid rgba(214,177,94,0.15)",
                }}
              >
                <div
                  className="text-2xl font-display font-bold"
                  style={{ color: "#F2F5FA" }}
                >
                  ₹18,450
                </div>
                <div className="text-xs mt-1" style={{ color: "#8D97A6" }}>
                  Average Profit
                </div>
              </div>
            </div>

            {/* SVG Line chart */}
            <div
              className="rounded-xl p-4 overflow-hidden"
              style={{
                background: "rgba(0,0,0,0.3)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div className="text-xs mb-3" style={{ color: "#8D97A6" }}>
                Income trend (last 16 weeks)
              </div>
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full"
                style={{ height: 120 }}
                aria-hidden="true"
                role="presentation"
              >
                <defs>
                  <linearGradient id="goldAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D6B15E" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#D6B15E" stopOpacity="0" />
                  </linearGradient>
                  <filter id="goldGlow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                {/* Area fill */}
                <polygon points={areaPoints} fill="url(#goldAreaGrad)" />
                {/* Line */}
                <polyline
                  points={polylinePoints}
                  fill="none"
                  stroke="#D6B15E"
                  strokeWidth="2"
                  filter="url(#goldGlow)"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {/* Last point highlight */}
                <circle
                  cx={points[points.length - 1].x}
                  cy={points[points.length - 1].y}
                  r="5"
                  fill="#D6B15E"
                  filter="url(#goldGlow)"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
