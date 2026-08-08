import Navbar from "@/components/navigation/Navbar";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";
import Experience from "@/components/experience/Experience";
import Playground from "@/components/playground/Playground";
import BeyondInterface from "@/components/sculpture/BeyondInterface";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";
import ScrollReveals from "@/components/animations/ScrollReveals";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Playground />
        <BeyondInterface />
        <Contact />
      </main>
      <Footer />
      <ScrollReveals />
    </>
  );
}
