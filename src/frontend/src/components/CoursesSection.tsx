import { ArrowRight, BookOpen, Star } from "lucide-react";
import { motion } from "motion/react";
import type { CourseData } from "../App";

const courses: CourseData[] = [
  {
    title: "Digital Marketing Mastery",
    price: "₹1,999",
    description:
      "Master SEO, social media, paid ads, and content strategy to drive exponential business growth.",
  },
  {
    title: "Financial Freedom Blueprint",
    price: "₹2,499",
    description:
      "Build passive income streams, master investment strategies, and achieve complete financial independence.",
  },
  {
    title: "High-Ticket Sales Secrets",
    price: "₹2,999",
    description:
      "Close premium deals, build authority, and scale your income through high-value client acquisition.",
  },
];

const ratings = [4.8, 4.9, 4.9];

interface Props {
  onEnroll: (course: CourseData) => void;
}

export default function CoursesSection({ onEnroll }: Props) {
  return (
    <section id="courses" className="section-padding">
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
            Premium Curriculum
          </span>
          <h2
            className="font-display font-bold mb-4"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
              color: "#F2F5FA",
            }}
          >
            Featured Courses
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: "#B8C0CC" }}
          >
            Industry-leading programs designed to deliver measurable income
            results within 90 days.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="glass-card p-6 flex flex-col group"
              style={{
                boxShadow:
                  "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
              }}
              data-ocid={`courses.item.${i + 1}`}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all group-hover:scale-110"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(214,177,94,0.2) 0%, rgba(201,162,74,0.1) 100%)",
                  border: "1px solid rgba(214,177,94,0.3)",
                }}
              >
                <BookOpen size={22} style={{ color: "#D6B15E" }} />
              </div>

              {/* Title */}
              <h3 className="font-display font-bold text-lg mb-2 text-white">
                {course.title}
              </h3>

              {/* Stars */}
              <div className="flex items-center gap-1.5 mb-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={14}
                    fill="#D6B15E"
                    style={{ color: "#D6B15E" }}
                  />
                ))}
                <span
                  className="text-xs font-semibold ml-1"
                  style={{ color: "#D6B15E" }}
                >
                  {ratings[i]}
                </span>
              </div>

              {/* Description */}
              <p
                className="text-sm leading-relaxed flex-1 mb-6"
                style={{ color: "#B8C0CC" }}
              >
                {course.description}
              </p>

              {/* Price + CTA */}
              <div className="flex items-center justify-between">
                <span
                  className="font-display font-bold text-xl gold-text-glow"
                  style={{ color: "#D6B15E" }}
                >
                  {course.price}
                </span>
                <button
                  type="button"
                  onClick={() => onEnroll(course)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 hover:brightness-110"
                  style={{
                    background:
                      "linear-gradient(135deg, #D6B15E 0%, #C9A24A 100%)",
                    color: "#111827",
                    boxShadow: "0 0 16px rgba(214,177,94,0.3)",
                  }}
                  data-ocid={`courses.item.${i + 1}`}
                >
                  Enroll Now
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
