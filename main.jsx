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
          <h2>Ground floor</h2>
          <span>Schematic, no scale</span>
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
          <span><i className="legend-companion" />Companion seat</span>
          
        </div>
      </section>
      <aside className="ticket">
        <div className="ticket-cap">
          <span>Admission &amp; access</span><span className="ticket-perforation" aria-hidden="true" />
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
            <small>Door {r.door}</small>
            <h3>{r.name}</h3>
            <div className="stats">
              <div>
                <strong>
                  {r.metres}
                  <span className="unit"> m</span>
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
            Print route card <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7zM16 11h1" /></svg>
          </button>
        </div>
      </aside>
      <section className="directions">
        <div>
          
          <h2>South doors to seat</h2>
        </div>
        <ol>
          {r.directions.map((s, i) => (
            <li key={s}>
              <b aria-hidden="true">{i + 1}</b>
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
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 21V10a7 7 0 0 1 14 0v11M2 21h20M10 21V10a2 2 0 0 1 4 0v11" /></svg>
          </span>{" "}
          Doorplan
        </strong>
        <span>
          Visitor services
        </span>
      </header>
      <section className="mast">
        
        <h1>
          Lantern Hall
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
        <span>Fictional venue study. Demonstration routes and seating.</span>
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


