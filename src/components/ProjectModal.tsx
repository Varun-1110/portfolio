import { useEffect } from "react";
import type { Project } from "../data";
import { Viz } from "./Viz";

export function ProjectModal({ project: p, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="ov" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="ban big">
          <Viz id={p.id} />
          <button className="x" aria-label="Close" onClick={onClose}>✕</button>
        </div>
        <div className="mb">
          <div className="eyebrow">{p.category}</div>
          <h3>{p.title}</h3>
          <p className="muted">{p.summary}</p>
          {p.metrics && (
            <div className="mets">
              {p.metrics.map((m) => (
                <div className="met" key={m.label}><b>{m.value}</b><span>{m.label}</span></div>
              ))}
            </div>
          )}
          <h5>The problem</h5>
          <p className="muted">{p.problem}</p>
          <h5>What I built</h5>
          <ul>{p.built.map((b, i) => <li key={i}>{b}</li>)}</ul>
          <h5>The outcome</h5>
          <p className="muted">{p.outcome}</p>
          <div className="tags pad">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
          <a className="btn btn-primary" href={p.repo} target="_blank" rel="noopener noreferrer">View source on GitHub ↗</a>
        </div>
      </div>
    </div>
  );
}
