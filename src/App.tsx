import { useEffect, useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Benchmarks } from "./components/Benchmarks";
import { Skills } from "./components/Skills";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  const [dark, setDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
  useReveal();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <>
      <Nav dark={dark} onToggle={() => setDark(!dark)} />
      <Hero />
      <Projects />
      <Benchmarks />
      <Skills />
      <About />
      <Contact />
      <footer>© 2026 Varun G · Built with React + TypeScript</footer>
    </>
  );
}
