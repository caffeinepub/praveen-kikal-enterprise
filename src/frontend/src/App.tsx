import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import ContactSection from "./components/ContactSection";
import CourseInterestModal from "./components/CourseInterestModal";
import CoursesSection from "./components/CoursesSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import ProgressSection from "./components/ProgressSection";
import StatsBar from "./components/StatsBar";
import TestimonialsSection from "./components/TestimonialsSection";

export interface CourseData {
  title: string;
  price: string;
  description: string;
}

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState<CourseData | null>(null);

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(135deg, #0B1220 0%, #05070C 100%)",
      }}
    >
      <Toaster richColors position="top-right" />
      <Navbar />
      <HeroSection />
      <StatsBar />
      <CoursesSection onEnroll={setSelectedCourse} />
      <ProgressSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />

      <CourseInterestModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
}
