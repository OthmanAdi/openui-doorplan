import React from "react";

const seatRows = Array.from({ length: 5 }, (_, row) =>
  Array.from({ length: 11 }, (_, col) => ({
    x: 212 + col * 19 + (col > 4 ? 25 : 0),
    y: 145 + row * 22 + Math.abs(col - 5) * 1.6,
  })),
).flat();

const variants = {
  foyer: {
    path: "M320 358 V289 H250 V255",
    door: [250, 255],
    seats: [{ id: "F1", x: 209, y: 242 }, { id: "F2", x: 233, y: 242 }],
    label: "Foyer passage level route, 35 metres, from south doors to front stalls. F1 guest space beside companion seat F2.",
  },
  east: {
    path: "M320 358 V306 H508 V216 H453",
    door: [453, 216],
    seats: [{ id: "E1", x: 416, y: 179 }, { id: "E2", x: 440, y: 179 }, { id: "E3", x: 464, y: 179 }],
    label: "East arcade level route, 95 metres, around the right side to east stalls. E1 guest space beside companion seats E2 and E3.",
  },
};

export default function VenueMap({ id }) {
  const { path, door, seats, label } = variants[id];
  return (
    <svg className="map" viewBox="58 22 524 366" role="img" aria-label={label}>
      <defs>
        <pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M18 0H0V18" className="map-grid" />
        </pattern>
        <pattern id="steps" width="8" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 1h8" className="map-dim-line" />
        </pattern>
      </defs>
      <rect x="58" y="22" width="524" height="366" className="map-ground" />
      <rect x="58" y="22" width="524" height="366" fill="url(#grid)" />
      <g className="map-dim-line">
        <path d="M65 338H575M65 344H575M95 351v35M545 351v35M86 46h14m-7-7v14m451 7h14m-7-7v14M86 302h14m-7-7v14m455-7h14m-7-7v14" />
        <path d="M110 76V51h80V36h245v15h97v25M108 310H90V83h30m402 0h27v227h-28" />
      </g>
      <path className="map-building" d="M119 77h72V49h244v28h91V311h-33v21H148v-21h-29Z" />
      <path className="map-stage" d="M193 53h239v44q-120 26-239 0Z" />
      <path className="map-dim-line" d="M201 91q110 23 223 0m-231 28q119 22 238 0M322 133v103" />
      <path className="map-room" d="M184 128h256v106l-34 34H215l-31-31Z" />
      <g className="map-seat">
        {seatRows.map(({ x, y }) => (
          <path key={x + "," + y} d={`M${x - 5} ${y - 4}h10v7q-5 4-10 0Z`} />
        ))}
      </g>
      <path d="M126 156h44v73h-44Z" fill="url(#steps)" className="map-stairs" />
      <path className="map-dim-line" d="M120 144h55v93h-55m57 39h-29v34m287-229v61h47V80m-32 157v34h32v-40M302 332v-12m36 12v-12" />
      <rect className="map-lift" x="131" y="91" width="32" height="31" />
      <path className="map-lift-cross" d="m140 100 14 13m0-13-14 13" />
      <path className="map-alternate" d="M320 358 V289 H250 V255 M320 306 H508 V216 H453" />
      <path className="map-route-shadow" d={path} />
      <path key={id} pathLength="1" className="map-route" d={path} />
      <circle cx="320" cy="358" r="7" className="map-start" />
      <g key={id + "-seats"} className="map-destination">
        <circle cx={door[0]} cy={door[1]} r="11" className="map-end" />
        <text x={door[0]} y={door[1] + 4} className="map-end-label">{id === "east" ? "E" : "F"}</text>
        {seats.map(({ id: seatId, x, y }, index) => (
          <g key={seatId} transform={`translate(${x} ${y})`}>
            <rect x="-10" y="-10" width="20" height="20" rx="3" className={index === 0 ? "map-space" : "map-companion"} />
            <text y="3.5" className={index === 0 ? "map-space-label" : "map-companion-label"}>{seatId}</text>
          </g>
        ))}
      </g>
      <g className="map-label">
        <text x="313" y="83">Stage</text>
        <text x="147" y="137" className="map-lift-label">Lift out</text>
        <text x="147" y="248">West steps</text>
        <text x="454" y="290">East arcade</text>
        <text x="225" y="310">Foyer</text>
        <text x="320" y="381" className="map-square-label">Lantern Square</text>
        <path d="M560 70 555 83l5-3 5 3Z" className="map-north" />
        <text x="560" y="64">N</text>
      </g>
    </svg>
  );
}

