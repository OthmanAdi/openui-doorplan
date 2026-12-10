import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  createLibrary,
  defineComponent,
  Renderer,
} from "@openuidev/react-lang";
import { z } from "zod";
import VenueMap from "./map.jsx";
import { routes, usableRoute } from "./logic.js";
import short from "./captures/short.json";
import together from "./captures/together.json";
import "./style.css";
const Preference = React.createContext(null);
function RouteView({ id }) {
  const { choice, select } = React.useContext(Preference);
  const r = routes[id];
  if (!r || id !== usableRoute(choice === "short" ? 1 : 2))
    return <p>Loading route…</p>;
  return (
    <div className="spread">
      <section className="plate">
        <div className="plate-head">
          <b>Ground floor</b>
          <span>PLAN / G</span>
        </div>
        <VenueMap id={id} />
        <div className="legend">
          <span>
            <i />
            Selected level route
          </span>
          <span>
            <em />
            South entrance
          </span>
          <span>Schematic · no scale</span>
        </div>
      </section>
      <aside className="ticket">
        <div className="ticket-cap">
          ADMISSION & ACCESS <b>✳</b>
        </div>
        <div className="ticket-content">
          <h2>Plan your arrival</h2>
          <fieldset>
            <legend>What matters to your party?</legend>
            {[
              ["short", "Shortest level route"],
              ["together", "Two companions together"],
            ].map(([key, title]) => (
              <label key={key}>
                <input
                  type="radio"
                  name="party"
                  checked={key === choice}
                  onChange={() => select(key)}
                />
                {title}
              </label>
            ))}
          </fieldset>
          <section aria-live="polite" className="route">
            <small>YOUR ROUTE · DOOR {r.door}</small>
            <h3>{r.name}</h3>
            <div className="stats">
              <div>
                <strong>
                  {r.metres}
                  <sup> m</sup>
                </strong>
                <span>level route</span>
              </div>
              <div>
                <strong>{r.companions}</strong>
                <span>companion {r.companions === 1 ? "seat" : "seats"}</span>
              </div>
            </div>
            <p>
              {r.section} · {r.seats}
            </p>
          </section>
          <button className="print" onClick={() => window.print()}>
            Print route card <span>↗</span>
          </button>
        </div>
      </aside>
      <section className="directions">
        <div>
          <small>WALKING NOTES</small>
          <h2>South doors to seat</h2>
        </div>
        <ol>
          {r.directions.map((s, i) => (
            <li key={s}>
              <b>0{i + 1}</b>
              {s}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
const RouteCard = defineComponent({
  name: "RouteCard",
  description: "Route selected for a fictional venue visitor.",
  props: z.object({ id: z.enum(["foyer", "east"]), instruction: z.string() }),
  component: ({ props }) => <RouteView {...props} />,
});
const library = createLibrary({ root: "RouteCard", components: [RouteCard] });
function App() {
  const [choice, select] = useState("short");
  const cap = choice === "short" ? short : together;
  return (
    <main>
      <header>
        <strong>
          <span className="mark" aria-hidden="true">
            ▥
          </span>{" "}
          Doorplan
        </strong>
        <span>
          VISITOR SERVICES <b> / </b> LANTERN HALL
        </span>
      </header>
      <section className="mast">
        <small>THE GUEST ROUTE GUIDE</small>
        <h1>
          Lantern Hall<span>.</span>
        </h1>
        <p>A level route from the square to your seat.</p>
      </section>
      <div className="notice">
        <b>Lift out of service</b>
        <span>The foyer and east arcade remain open on the ground floor.</span>
      </div>
      <Preference.Provider value={{ choice, select }}>
        <Renderer
          response={cap.response}
          library={library}
          isStreaming={false}
        />
      </Preference.Provider>
      <footer>
        <span>Fictional venue study · Demonstration routes and seating.</span>
        <details>
          <summary>OpenUI model capture</summary>
          <p>
            Saved local {cap.model} response. The renderer uses the selected
            route identifier.
          </p>
          <code>{cap.response}</code>
        </details>
      </footer>
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
