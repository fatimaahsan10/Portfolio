import { Navigation } from "@/components/navigation";
import {
  Hero,
  Projects,
  Experience,
  Recognition,
  Certifications,
  Skills,
  Contact,
} from "@/components/sections/portfolio";
import { personSchema } from "@/lib/seo";
import {
  CanadaHighlight,
  Publications,
  Research,
  Writing,
} from "@/components/sections/research";
import { MotionEnhancements } from "@/components/motion-enhancements";
export default function Home() {
  return (
    <>
      <MotionEnhancements />
      <Navigation />
      <main id="main-content" className="container">
        <Hero />
        <CanadaHighlight />
        <Research />
        <Projects />
        <Publications />
        <Writing />
        <Experience />
        <Recognition />
        <Certifications />
        <Skills />
      </main>
      <Contact />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
