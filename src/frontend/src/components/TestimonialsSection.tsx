import { Quote, Star } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Digital Marketing Executive",
    quote:
      "Praveen's coaching completely changed my career trajectory. Within 6 months, I landed a high-paying role and doubled my income. The High-Ticket Sales course is absolutely world-class.",
    rating: 5,
    image: "/assets/generated/testimonial-sarah.dim_200x200.jpg",
    income: "₹2.4L/mo",
  },
  {
    name: "Rahul Sharma",
    role: "Freelance Finance Consultant",
    quote:
      "The Financial Freedom Blueprint gave me the roadmap I needed. I went from struggling freelancer to building a 7-figure consulting practice. Best investment of my life.",
    rating: 5,
    image: "/assets/generated/testimonial-rahul.dim_200x200.jpg",
    income: "₹1.8L/mo",
  },
  {
    name: "Anita Rao",
    role: "E-Commerce Entrepreneur",
    quote:
      "I was skeptical at first, but the results speak for themselves. The Digital Marketing Mastery course alone helped me scale my business 3x in just 90 days.",
    rating: 5,
    image: "/assets/generated/testimonial-anita.dim_200x200.jpg",
    income: "₹3.1L/mo",
  },
];

const starCounts = [5, 5, 5];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-padding">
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
            Success Stories
          </span>
          <h2
            className="font-display font-bold"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
              color: "#F2F5FA",
            }}
          >
            Testimonials
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="glass-card p-6 flex flex-col"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <Quote
                size={28}
                className="mb-4"
                style={{ color: "rgba(214,177,94,0.35)" }}
              />

              <p
                className="text-sm leading-relaxed flex-1 mb-6"
                style={{ color: "#B8C0CC" }}
              >
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2"
                  style={{ borderColor: "rgba(214,177,94,0.3)" }}
                />
                <div className="flex-1">
                  <div className="font-semibold text-sm text-white">
                    {t.name}
                  </div>
                  <div className="text-xs" style={{ color: "#8D97A6" }}>
                    {t.role}
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className="font-display font-bold text-sm"
                    style={{ color: "#D6B15E" }}
                  >
                    {t.income}
                  </div>
                  <div className="flex gap-0.5 justify-end mt-0.5">
                    {Array.from({ length: starCounts[i] }).map((_, si) => (
                      <Star
                        key={`star-${t.name}-${si}`}
                        size={10}
                        fill="#D6B15E"
                        style={{ color: "#D6B15E" }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
