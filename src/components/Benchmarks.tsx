import { BENCH } from "../data";

export function Benchmarks() {
  return (
    <section id="benchmarks">
      <div className="container">
        <div className="eyebrow">Under the hood</div>
        <h2>Why LightGBM won</h2>
        <p className="sub">
          Six models were tested on the Walmart M5 data for the Retail Intelligence Platform. Lower RMSE is better,
          and LightGBM was also the fastest to serve at under 5 ms per prediction.
        </p>
        <div className="card card-pad rv">
          {BENCH.map((b) => (
            <div className={"brow" + (b.best ? " best" : "")} key={b.name}>
              <em>{b.name}</em>
              <i><u style={{ width: `${100 - (b.rmse - 2.1) * 220}%` }} /></i>
              <b>{b.rmse.toFixed(4)}</b>
            </div>
          ))}
          <div className="flow">
            {["M5 CSVs", "SQLite", "Feature pipeline", "LightGBM", "REST API", "Streamlit UI"].map((s, i, a) => (
              <span key={s}>{s}{i < a.length - 1 && <i className="ar">→</i>}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
