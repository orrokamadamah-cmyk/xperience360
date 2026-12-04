import React, { useState } from "react";

export default function CostCalculator() {
  const [price, setPrice] = useState(950);
  const [units, setUnits] = useState(12);
  return (
    <section className="alt" id="calc">
      <div className="calc">
        <div>
          <p className="kicker">
            <i></i> Cost per apartment
          </p>
          <h2>
            One tour, <em>many homes.</em>
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "18px" }}>
            The pilot price covers one layout, but the tour works for every
            apartment sharing that layout. Estimate what it costs per home.
          </p>
          <label htmlFor="opt">Pilot option</label>
          <select
            id="opt"
            value={price}
            onChange={(event) => setPrice(Number(event.target.value))}
          >
            <option value="300">Finished panoramas – £300</option>
            <option value="950">Furnished 3D model – £950</option>
            <option value="1500">Plans and finishes – from £1,500</option>
          </select>
          <label htmlFor="units">
            Apartments sharing the layout: <output id="uo">{units}</output>
          </label>
          <input
            id="units"
            type="range"
            min="1"
            max="60"
            value={units}
            onChange={(event) => setUnits(Number(event.target.value))}
          />
        </div>
        <div className="result">
          <div className="big" id="per">
            £{Math.round(price / units).toLocaleString("en-GB")}
          </div>
          <p>
            per apartment, based on <span id="ul">{units}</span> homes
          </p>
          <p style={{ marginTop: "20px" }}>
            <a className="btn light" href="https://tally.so/r/KplL4M">
              Get a fixed quote
            </a>
          </p>
        </div>
      </div>
      <p className="fine" style={{ marginTop: "22px" }}>
        Illustrative arithmetic only (price ÷ apartments). “Plans and finishes”
        starts from £1,500 and is quoted after we review your drawings.
      </p>
    </section>
  );
}
