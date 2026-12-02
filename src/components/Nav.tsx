import { useEffect, useState } from "react";

const LINKS: [string, string][] = [
  ["projects", "Projects"],
  ["benchmarks", "Benchmarks"],
  ["skills", "Skills"],
  ["about", "About"],
  ["contact", "Contact"],
];

export function Nav({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand">Varun G</a>
        <nav className={"links" + (open ? " open" : "")} onClick={() => setOpen(false)}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={"#" + id} className={active === id ? "on" : ""}>{label}</a>
          ))}
        </nav>
        <div className="nav-r">
          <button className="btn btn-secondary btn-sm" aria-label="Toggle theme" onClick={onToggle}>
            {dark ? "Light" : "Dark"}
          </button>
          <button className="btn btn-secondary btn-sm menu" aria-label="Menu" onClick={() => setOpen(!open)}>Menu</button>
        </div>
      </div>
    </header>
  );
}
