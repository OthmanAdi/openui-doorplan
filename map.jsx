import React from "react";
const seats = Array.from({ length: 6 }, (_, r) =>
  Array.from({ length: 11 }, (_, c) => ({
    x: 221 + c * 14.5,
    y: 125 + r * 18,
  })),
).flat();
function Tree({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="13" fill="#c6d3ac" stroke="#71896f" />
      <path d="M-8 7 6-7M0 0l0-7m0 7 7 0" fill="none" stroke="#8da28a" />
    </g>
  );
}
export default function VenueMap({ id }) {
  const east = id === "east";
  const path = east
    ? "M320 358 V299 H486 V183 H394"
    : "M320 358 V291 H263 V240";
  return (
    <svg
      className="map"
      viewBox="0 0 640 410"
      role="img"
      aria-label={
        east
          ? "East arcade level route, 95 metres, around the right side to east stalls"
          : "Foyer passage level route, 35 metres, from south doors to front stalls"
      }
    >
      <defs>
        <pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M18 0H0V18" fill="none" stroke="#d3d5bf" strokeWidth=".6" />
        </pattern>
        <pattern id="pave" width="10" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 7h10M4 0v7"
            stroke="#c6c6b1"
            fill="none"
            strokeWidth=".5"
          />
        </pattern>
        <pattern id="steps" width="9" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 0h9" stroke="#989d82" strokeWidth="2" />
        </pattern>
      </defs>
      <rect width="640" height="410" fill="#e9ebd9" />
      <rect width="640" height="410" fill="url(#grid)" />
      <g fill="#cfd6bb" stroke="#afb99c">
        <path d="M0 46h72v141H0zM0 198h73v117H0zM558 75h82v212h-82z" />
        <path d="M78 20h477v17H78z" />
      </g>
      <path d="M0 344h640v66H0z" fill="#dedec7" />
      <path d="M0 344h640v66H0z" fill="url(#pave)" />
      {[
        [51, 50],
        [49, 290],
        [586, 48],
        [585, 299],
        [99, 368],
        [511, 368],
        [545, 368],
      ].map(([x, y]) => (
        <Tree key={x + "," + y} x={x} y={y} />
      ))}
      <path
        d="M104 79h84v-26h235v26h107v221h-35v32H147v-32h-43z"
        fill="#cbd0af"
        transform="translate(4 5)"
      />
      <path
        d="M104 79h84v-26h235v26h107v221h-35v32H147v-32h-43z"
        fill="#fcfae9"
        stroke="#566a54"
        strokeWidth="3"
      />
      <path d="M190 55h230v36H190z" fill="#c4c9a9" stroke="#6b785e" />
      <path
        d="M197 99h216v137l-30 20H218l-21-19z"
        fill="#e6e5cb"
        stroke="#9fa98b"
        strokeWidth="1.5"
      />
      {seats.map(({ x, y }) => (
        <path
          key={x + "," + y}
          d={`M${x - 4} ${y - 3}h8v5q-4 3-8 0z`}
          fill="#bcc4a8"
          stroke="#869778"
          strokeWidth=".7"
        />
      ))}
      <path d="M105 155h72v84h-72z" fill="url(#steps)" stroke="#87977a" />
      <path
        d="M425 80v65h43v-65M425 223v38h43v-38M175 260h-28v38m-40-178h59"
        fill="none"
        stroke="#809172"
        strokeWidth="2"
      />
      <rect
        x="113"
        y="94"
        width="46"
        height="43"
        fill="#efcfb9"
        stroke="#a2674a"
      />
      <path d="m122 102 26 25m0-25-26 25" stroke="#b8694d" strokeWidth="2" />
      <path
        d="M320 358 V291 H263 V240 M320 299 H486 V183 H394"
        fill="none"
        stroke="#a4ac90"
        strokeDasharray="3 5"
        strokeWidth="3"
      />
      <path
        d={path}
        fill="none"
        stroke="#fbf8e9"
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <path
        d={path}
        fill="none"
        stroke="#117353"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <circle
        cx="320"
        cy="358"
        r="8"
        fill="#fffdf3"
        stroke="#117353"
        strokeWidth="4"
      />
      <g transform={east ? "translate(394 183)" : "translate(263 240)"}>
        <circle r="13" fill="#104b3d" />
        <text
          y="5"
          textAnchor="middle"
          fill="#fff"
          fontSize="14"
          fontWeight="bold"
        >
          {east ? "E" : "F"}
        </text>
      </g>
      <g
        fill="#415545"
        textAnchor="middle"
        fontFamily="Arial,sans-serif"
        fontSize="11"
        fontWeight="bold"
        letterSpacing="1.2"
      >
        <text x="306" y="78">
          STAGE
        </text>
        <text x="146" y="255">
          WEST STEPS
        </text>
        <text x="426" y="278">
          EAST ARCADE
        </text>
        <text x="218" y="311">
          FOYER
        </text>
        <text x="320" y="385">
          LANTERN SQUARE
        </text>
        <text x="139" y="149" fill="#924c36">
          LIFT OUT
        </text>
      </g>
      <g transform="translate(588 92)" fill="#435a47">
        <path d="M0-15 5 5 0 1-5 5z" />
        <text y="20" textAnchor="middle" fontSize="11">
          N
        </text>
      </g>
    </svg>
  );
}
