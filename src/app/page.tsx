import Hero from "@/components/sections/Hero";
import PathwaySection from "@/components/sections/PathwaySection";
import FeaturedPrograms from "@/components/sections/FeaturedPrograms";
import UpcomingCohorts from "@/components/sections/UpcomingCohorts";
import ExamPreparation from "@/components/sections/ExamPreparation";
import TechnologyCourses from "@/components/sections/TechnologyCourses";
import StudentSuccess from "@/components/sections/StudentSuccess";
import WhySolutionTee from "@/components/sections/WhySolutionTee";
import LearningMethodology from "@/components/sections/LearningMethodology";
import LearningModel from "@/components/sections/LearningModel";
import FeaturedResources from "@/components/sections/FeaturedResources";
import BlogPreview from "@/components/sections/BlogPreview";
import Testimonials from "@/components/sections/Testimonials";
import CallToAction from "@/components/sections/CallToAction";
import Contact from "@/components/sections/Contact";
import { educationFeatures, technologyFeatures } from "@/data/pathways";

export default function Home() {
  return (
    <>
      <Hero />

      <PathwaySection
        id="education"
        eyebrow="Education"
        title="Exam preparation and academic support"
        description="Structured classes for JAMB, WAEC, NECO and Post-UTME, plus admission guidance and academic tutoring."
        features={educationFeatures}
        ctaLabel="Explore Education"
        ctaHref="/education"
        bg="neutral"
      />

      <PathwaySection
        id="technology"
        eyebrow="Technology"
        title="Practical skills for the digital economy"
        description="Web development, software development, data analytics, UI/UX design and digital marketing training."
        features={technologyFeatures}
        ctaLabel="Explore Technology"
        ctaHref="/technology"
        bg="white"
      />

      <FeaturedPrograms />
      <UpcomingCohorts />
      <ExamPreparation />
      <TechnologyCourses />
      <StudentSuccess />
      <WhySolutionTee />
      <LearningMethodology />
      <LearningModel />
      <FeaturedResources />
      <BlogPreview />
      <Testimonials />
      <CallToAction />
      <Contact />
    </>
  );
}
