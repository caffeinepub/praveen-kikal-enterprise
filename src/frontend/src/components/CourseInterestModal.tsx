import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { CourseData } from "../App";
import { createActorWithConfig } from "../config";

interface Props {
  course: CourseData | null;
  onClose: () => void;
}

export default function CourseInterestModal({ course, onClose }: Props) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!course) {
      setForm({ name: "", email: "", message: "" });
      setSubmitted(false);
      setErrors({});
    }
  }, [course]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = "Valid email required";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    if (!course) return;
    setErrors({});
    setLoading(true);
    try {
      const actor = await createActorWithConfig();
      await actor.submitCourseInterest(
        form.name,
        form.email,
        course.title,
        form.message,
      );
      setSubmitted(true);
      toast.success("Course interest submitted! We'll contact you shortly.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {course && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
            style={{
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(6px)",
            }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="w-full max-w-md rounded-2xl p-8 pointer-events-auto"
              style={{
                background: "linear-gradient(160deg, #0F1A2E 0%, #0B1220 100%)",
                border: "1px solid rgba(214,177,94,0.25)",
                boxShadow:
                  "0 25px 80px rgba(0,0,0,0.7), 0 0 40px rgba(214,177,94,0.1)",
              }}
              data-ocid="courses.dialog"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-1"
                    style={{ color: "#D6B15E" }}
                  >
                    Enroll in Course
                  </p>
                  <h3 className="font-display font-bold text-xl text-white">
                    {course.title}
                  </h3>
                  <p
                    className="text-sm font-bold mt-0.5"
                    style={{ color: "#D6B15E" }}
                  >
                    {course.price}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                  style={{ color: "#8D97A6" }}
                  data-ocid="courses.close_button"
                >
                  <X size={18} />
                </button>
              </div>

              {submitted ? (
                <div
                  className="flex flex-col items-center py-10 text-center"
                  data-ocid="courses.success_state"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                    style={{
                      background: "rgba(214,177,94,0.12)",
                      border: "1px solid rgba(214,177,94,0.3)",
                    }}
                  >
                    <CheckCircle size={32} style={{ color: "#D6B15E" }} />
                  </div>
                  <h4 className="font-display font-bold text-lg text-white mb-2">
                    Request Submitted!
                  </h4>
                  <p className="text-sm" style={{ color: "#B8C0CC" }}>
                    We'll reach out within 24 hours to complete your enrollment.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 px-8 py-2.5 rounded-full font-semibold text-sm"
                    style={{
                      background:
                        "linear-gradient(135deg, #D6B15E 0%, #C9A24A 100%)",
                      color: "#111827",
                    }}
                    data-ocid="courses.confirm_button"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="space-y-4 mb-6">
                    <div>
                      <Label
                        htmlFor="modal-name"
                        className="text-xs uppercase tracking-wider font-semibold mb-1.5 block"
                        style={{ color: "#8D97A6" }}
                      >
                        Full Name
                      </Label>
                      <Input
                        id="modal-name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        className="bg-navy-700/60 border-white/10 text-white placeholder:text-gray-600"
                        data-ocid="courses.input"
                      />
                      {errors.name && (
                        <p
                          className="text-xs text-red-400 mt-1"
                          data-ocid="courses.error_state"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label
                        htmlFor="modal-email"
                        className="text-xs uppercase tracking-wider font-semibold mb-1.5 block"
                        style={{ color: "#8D97A6" }}
                      >
                        Email Address
                      </Label>
                      <Input
                        id="modal-email"
                        type="email"
                        placeholder="Your email address"
                        value={form.email}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, email: e.target.value }))
                        }
                        className="bg-navy-700/60 border-white/10 text-white placeholder:text-gray-600"
                        data-ocid="courses.input"
                      />
                      {errors.email && (
                        <p
                          className="text-xs text-red-400 mt-1"
                          data-ocid="courses.error_state"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label
                        htmlFor="modal-message"
                        className="text-xs uppercase tracking-wider font-semibold mb-1.5 block"
                        style={{ color: "#8D97A6" }}
                      >
                        Message (optional)
                      </Label>
                      <Textarea
                        id="modal-message"
                        placeholder="Any questions or goals?"
                        rows={3}
                        value={form.message}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, message: e.target.value }))
                        }
                        className="bg-navy-700/60 border-white/10 text-white placeholder:text-gray-600 resize-none"
                        data-ocid="courses.textarea"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      onClick={onClose}
                      className="flex-1 rounded-full py-3 font-semibold"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        color: "#B8C0CC",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                      data-ocid="courses.cancel_button"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="flex-1 rounded-full py-3 font-semibold transition-all hover:brightness-110"
                      style={{
                        background:
                          "linear-gradient(135deg, #D6B15E 0%, #C9A24A 100%)",
                        color: "#111827",
                        boxShadow: "0 0 16px rgba(214,177,94,0.3)",
                      }}
                      data-ocid="courses.submit_button"
                    >
                      {loading ? (
                        <span
                          className="flex items-center gap-2 justify-center"
                          data-ocid="courses.loading_state"
                        >
                          <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                          Submitting...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2 justify-center">
                          <Send size={15} /> Submit
                        </span>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
