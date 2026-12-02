import { GITHUB } from "../data";

export function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <div className="cta rv">
          <h2>Let’s build something useful</h2>
          <p>Browse the code for every project on GitHub, or reach out about internships and analyst or ML roles.</p>
          <a className="btn btn-secondary" href={GITHUB} target="_blank" rel="noopener noreferrer">Visit my GitHub ↗</a>
        </div>
      </div>
    </section>
  );
}
