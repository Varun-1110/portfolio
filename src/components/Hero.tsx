import { GITHUB, ROLES, STATS } from "../data";
import { Typed } from "./Typed";

export function Hero() {
  return (
    <header className="hero container" id="top">
      <span className="badge badge-signal"><i className="dot" />Open to data science roles</span>
      <h1>
        Hi, I’m <span className="sig">Varun G</span>
      </h1>
      <Typed words={ROLES} />
      <p className="lead">
        B.Sc Data Science graduate who turns raw data into forecasts, dashboards and decisions. I build end-to-end
        projects: SQL and feature engineering, model benchmarking, REST APIs and clean interfaces that people can
        actually use.
      </p>
      <div className="btns">
        <a className="btn btn-primary" href="#projects">View projects</a>
        <a className="btn btn-secondary" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
      <div className="stats rv">
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <b>{s.value}</b>
            <span className="eyebrow">{s.label}</span>
          </div>
        ))}
      </div>
    </header>
  );
}
