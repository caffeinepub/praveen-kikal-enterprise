import { TrendingUp, Trophy, Users } from "lucide-react";
import { motion } from "motion/react";

const stats = [
  {
    icon: Users,
    value: "5,000+",
    label: "Students Enrolled",
    color: "#D6B15E",
  },
  { icon: Trophy, value: "95%", label: "Success Rate", color: "#D6B15E" },
  {
    icon: TrendingUp,
    value: "₹18L",
    label: "Average Earnings",
    color: "#D6B15E",
  },
];

export default function StatsBar() {
  return (
    <section
      className="py-10 px-6 relative"
      style={{
        background: "rgba(15,26,46,0.8)",
        backdropFilter: "blur(10px)",
        borderTop: "1px solid rgba(214,177,94,0.12)",
        borderBottom: "1px solid rgba(214,177,94,0.12)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-3 gap-6 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="flex justify-center mb-2">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(214,177,94,0.12)",
                    border: "1px solid rgba(214,177,94,0.2)",
                  }}
                >
                  <stat.icon size={18} style={{ color: stat.color }} />
                </div>
              </div>
              <div
                className="text-2xl md:text-3xl font-display font-bold gold-text-glow"
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs md:text-sm mt-1"
                style={{ color: "#8D97A6" }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
