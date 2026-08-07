import About from "@/components/about";
import Contact from "@/components/contact";
import Hero from "@/components/hero";
import Music from "@/components/music";
import Projects from "@/components/projects";
import Writing from "@/components/writing";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Writing />
      <Music />
      <About />
      <Contact />
    </>
  );
}
