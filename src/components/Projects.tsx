import { useState } from "react";
import { PROJECTS, type Project } from "../data";
import { useReveal } from "../hooks/useReveal";
import { ProjectModal } from "./ProjectModal";
import { Viz } from "./Viz";

const TABS = ["All", "Machine Learning", "Analytics"] as const;

export function Projects() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const list = PROJECTS.filter((p) => tab === "All" || p.group === tab);
  useReveal(tab);

  return (
    <section id="projects">
      <div className="container">
        <div className="eyebrow">Selected work</div>
        <h2>Projects</h2>
        <p className="sub">
          Forecasting, analytics and decision-support projects. Each one starts with a real question and ends with
          something usable. Click a card for the full case study.
        </p>
        <div className="tabs">
          {TABS.map((t) => (
            <button key={t} className={"tab" + (t === tab ? " on" : "")} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        <div className="grid">
          {list.map((p) => (
            <article
              key={p.id}
              className={"card pcard rv" + (p.badge && tab === "All" ? " feat" : "")}
              onClick={() => setOpen(p)}
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setOpen(p)}
            >
              <div className="ban">
                <Viz id={p.id} />
                {p.badge && <span className="badge badge-ink">{p.badge}</span>}
              </div>
              <div className="body">
                <div className="eyebrow">{p.category}</div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <ul className="hl">{p.highlights.map((h, i) => <li key={i}>{h}</li>)}</ul>
                {p.metrics && (
                  <div className="chips">
                    {p.metrics.map((m) => (
                      <div className="chip" key={m.label}><b>{m.value}</b><span>{m.label}</span></div>
                    ))}
                  </div>
                )}
                <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                <span className="more">Read case study →</span>
              </div>
            </article>
          ))}
        </div>
      </div>
      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
