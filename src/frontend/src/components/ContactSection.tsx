import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { createActorWithConfig } from "../config";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = "Valid email required";
    if (!form.phone.trim()) e.phone = "Phone number required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const actor = await createActorWithConfig();
      await actor.submitContactLead(
        form.name,
        form.email,
        form.phone,
        form.message,
      );
      setSubmitted(true);
      toast.success("Message sent successfully! We'll reach out soon.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding">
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
            Get In Touch
          </span>
          <h2
            className="font-display font-bold"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
              color: "#F2F5FA",
            }}
          >
            Contact Us
          </h2>
          <p
            className="text-base mt-3 max-w-lg mx-auto"
            style={{ color: "#B8C0CC" }}
          >
            Ready to transform your skills into income? Reach out and let's
            start your journey.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="glass-card p-8 h-full">
              <h3 className="font-display font-bold text-xl text-white mb-8">
                Get In Touch
              </h3>

              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "rgba(214,177,94,0.12)",
                      border: "1px solid rgba(214,177,94,0.25)",
                    }}
                  >
                    <Phone size={20} style={{ color: "#D6B15E" }} />
                  </div>
                  <div>
                    <div
                      className="text-xs font-semibold uppercase tracking-wider mb-1"
                      style={{ color: "#8D97A6" }}
                    >
                      Phone
                    </div>
                    <a
                      href="tel:+916376831163"
                      className="text-white font-semibold hover:text-gold transition-colors text-base"
                      style={{ color: "#F2F5FA" }}
                    >
                      +91 6376831163
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "rgba(214,177,94,0.12)",
                      border: "1px solid rgba(214,177,94,0.25)",
                    }}
                  >
                    <Mail size={20} style={{ color: "#D6B15E" }} />
                  </div>
                  <div>
                    <div
                      className="text-xs font-semibold uppercase tracking-wider mb-1"
                      style={{ color: "#8D97A6" }}
                    >
                      Email
                    </div>
                    <a
                      href="mailto:Kilakpraveen62@gmail.com"
                      className="font-semibold hover:underline text-base break-all"
                      style={{ color: "#D6B15E" }}
                    >
                      Kilakpraveen62@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "rgba(214,177,94,0.12)",
                      border: "1px solid rgba(214,177,94,0.25)",
                    }}
                  >
                    <MapPin size={20} style={{ color: "#D6B15E" }} />
                  </div>
                  <div>
                    <div
                      className="text-xs font-semibold uppercase tracking-wider mb-1"
                      style={{ color: "#8D97A6" }}
                    >
                      Address
                    </div>
                    <address
                      className="not-italic text-sm leading-relaxed"
                      style={{ color: "#B8C0CC" }}
                    >
                      Bhanwar Lal, Barna Main Road,
                      <br />
                      Barna, Degana, Nagaur,
                      <br />
                      Rajasthan, India — 341503
                    </address>
                  </div>
                </div>
              </div>

              {/* Decorative divider */}
              <div
                className="mt-10 pt-8 border-t"
                style={{ borderColor: "rgba(214,177,94,0.12)" }}
              >
                <p className="text-sm" style={{ color: "#8D97A6" }}>
                  <span style={{ color: "#D6B15E" }} className="font-semibold">
                    Office hours:
                  </span>{" "}
                  Monday–Saturday, 10am–7pm IST
                </p>
                <p className="text-xs mt-2" style={{ color: "#8D97A6" }}>
                  Typically respond within 24 hours.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="glass-card p-8">
              {submitted ? (
                <div
                  className="flex flex-col items-center justify-center py-16 text-center"
                  data-ocid="contact.success_state"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                    style={{
                      background: "rgba(74,222,128,0.12)",
                      border: "1px solid rgba(74,222,128,0.3)",
                    }}
                  >
                    <CheckCircle size={32} className="text-green-400" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-sm" style={{ color: "#B8C0CC" }}>
                    Thank you for reaching out. We'll get back to you within 24
                    hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm underline"
                    style={{ color: "#D6B15E" }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-display font-bold text-xl text-white mb-6">
                    Send a Message
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <Label
                        htmlFor="contact-name"
                        className="text-xs font-semibold uppercase tracking-wider mb-1.5 block"
                        style={{ color: "#8D97A6" }}
                      >
                        Full Name
                      </Label>
                      <Input
                        id="contact-name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        className="bg-navy-700/60 border-white/10 text-white placeholder:text-gray-600 focus:border-gold/50 focus:ring-gold/20"
                        data-ocid="contact.input"
                      />
                      {errors.name && (
                        <p
                          className="text-xs text-red-400 mt-1"
                          data-ocid="contact.error_state"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label
                        htmlFor="contact-email"
                        className="text-xs font-semibold uppercase tracking-wider mb-1.5 block"
                        style={{ color: "#8D97A6" }}
                      >
                        Email
                      </Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="Your email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, email: e.target.value }))
                        }
                        className="bg-navy-700/60 border-white/10 text-white placeholder:text-gray-600 focus:border-gold/50"
                        data-ocid="contact.input"
                      />
                      {errors.email && (
                        <p
                          className="text-xs text-red-400 mt-1"
                          data-ocid="contact.error_state"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <Label
                      htmlFor="contact-phone"
                      className="text-xs font-semibold uppercase tracking-wider mb-1.5 block"
                      style={{ color: "#8D97A6" }}
                    >
                      Phone Number
                    </Label>
                    <Input
                      id="contact-phone"
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="bg-navy-700/60 border-white/10 text-white placeholder:text-gray-600 focus:border-gold/50"
                      data-ocid="contact.input"
                    />
                    {errors.phone && (
                      <p
                        className="text-xs text-red-400 mt-1"
                        data-ocid="contact.error_state"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="mb-6">
                    <Label
                      htmlFor="contact-message"
                      className="text-xs font-semibold uppercase tracking-wider mb-1.5 block"
                      style={{ color: "#8D97A6" }}
                    >
                      Message
                    </Label>
                    <Textarea
                      id="contact-message"
                      placeholder="Tell us about your goals..."
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      className="bg-navy-700/60 border-white/10 text-white placeholder:text-gray-600 focus:border-gold/50 resize-none"
                      data-ocid="contact.textarea"
                    />
                    {errors.message && (
                      <p
                        className="text-xs text-red-400 mt-1"
                        data-ocid="contact.error_state"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full py-3 font-semibold text-base transition-all duration-300 hover:scale-[1.02] hover:brightness-110"
                    style={{
                      background:
                        "linear-gradient(135deg, #D6B15E 0%, #C9A24A 100%)",
                      color: "#111827",
                      boxShadow: "0 0 20px rgba(214,177,94,0.3)",
                    }}
                    data-ocid="contact.submit_button"
                  >
                    {loading ? (
                      <span
                        className="flex items-center gap-2 justify-center"
                        data-ocid="contact.loading_state"
                      >
                        <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 justify-center">
                        <Send size={16} /> Send Message
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
