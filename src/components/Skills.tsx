import { SKILLS } from "../data";

export function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="eyebrow">Toolbox</div>
        <h2>Skills</h2>
        <p className="sub">The tools I use to move from raw data to deployed insight.</p>
        <div className="skills">
          {SKILLS.map((g) => (
            <div className="sk rv" key={g.title}>
              <h3>{g.title}</h3>
              {g.items.map(([name, pct]) => (
                <div className="bar" key={name}>
                  {name}
                  <i><u style={{ width: `${pct}%` }} /></i>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
