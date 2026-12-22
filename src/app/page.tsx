import JsonLd from "@/components/JsonLd";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Experience from "@/components/home/Experience";
import Projects from "@/components/home/Projects";
import JourneyTeaser from "@/components/home/JourneyTeaser";
import Contact from "@/components/home/Contact";
import StatStrip from "@/components/ui/StatStrip";
import { homeStats } from "@/data";

export default function Home() {
  return (
    <>
      <JsonLd />
      <main id="main">
        <Hero />
        <StatStrip stats={homeStats} />
        <About />
        <Experience />
        <Projects />
        <JourneyTeaser />
        <Contact />
      </main>
    </>
  );
}
