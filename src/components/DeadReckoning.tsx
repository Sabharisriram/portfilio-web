"use client";

import { useState } from "react";

/* ── Ported from calcFuturePosition() in payanam/backend/src/services/gemini.js ── */

const EARTH_KM = 6371;
const toRad = (d: number) => (d * Math.PI) / 180;
const toDeg = (r: number) => (r * 180) / Math.PI;

type LatLng = { lat: number; lng: number };

function bearingTo(from: LatLng, to: LatLng): number {
  const lat1 = toRad(from.lat);
  const lat2 = toRad(to.lat);
  const dLon = toRad(to.lng - from.lng);
  const y = Math.sin(dLon) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
  return Math.atan2(y, x);
}

function project(from: LatLng, brng: number, distKm: number): LatLng {
  const lat1 = toRad(from.lat);
  const ang = distKm / EARTH_KM;
  const lat2 = Math.asin(
    Math.sin(lat1) * Math.cos(ang) + Math.cos(lat1) * Math.sin(ang) * Math.cos(brng)
  );
  const lng2 =
    toRad(from.lng) +
    Math.atan2(
      Math.sin(brng) * Math.sin(ang) * Math.cos(lat1),
      Math.cos(ang) - Math.sin(lat1) * Math.sin(lat2)
    );
  return { lat: toDeg(lat2), lng: toDeg(lng2) };
}

function distanceKm(a: LatLng, b: LatLng): number {
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_KM * Math.asin(Math.sqrt(h));
}

/* ── A real route: Chennai to Coimbatore, with the car currently at Vellore ── */

const TOWNS: (LatLng & { name: string; dy?: number })[] = [
  { name: "Chennai", lat: 13.0827, lng: 80.2707 },
  { name: "Vellore", lat: 12.9165, lng: 79.1325 },
  { name: "Krishnagiri", lat: 12.5266, lng: 78.215 },
  { name: "Salem", lat: 11.6643, lng: 78.146, dy: 22 },
  { name: "Erode", lat: 11.341, lng: 77.7172, dy: 22 },
  { name: "Coimbatore", lat: 11.0168, lng: 76.9558 },
];
const CURRENT: LatLng = TOWNS[1];
const DEST: LatLng = TOWNS[5];

// equirectangular projection into the SVG viewBox, north up
const W = 720;
const H = 300;
const PAD = 56;
const LNG_MIN = 76.9558;
const LNG_MAX = 80.2707;
const LAT_MIN = 11.0168;
const LAT_MAX = 13.0827;
const px = (p: LatLng): [number, number] => [
  PAD + ((p.lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * (W - 2 * PAD),
  PAD + ((LAT_MAX - p.lat) / (LAT_MAX - LAT_MIN)) * (H - 2 * PAD),
];

export default function DeadReckoning() {
  const [delay, setDelay] = useState(60);
  const [speed, setSpeed] = useState(60);

  const brng = bearingTo(CURRENT, DEST);
  const remaining = distanceKm(CURRENT, DEST);
  const travelled = Math.min((speed * delay) / 60, remaining);
  const future = project(CURRENT, brng, travelled);

  const [cx, cy] = px(CURRENT);
  const [fx, fy] = px(future);
  const [dx, dy] = px(DEST);
  const bearingDeg = (toDeg(brng) + 360) % 360;

  return (
    <div className="instrument panel rounded-xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr]">
        <div className="min-w-0 p-5 lg:border-r border-[var(--line)]">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto"
            role="img"
            aria-label={`Route from Chennai to Coimbatore. The car is at Vellore. After ${delay} minutes at ${speed} kilometres per hour it is projected ${travelled.toFixed(0)} kilometres further along the bearing to the destination.`}
          >
            {/* the road, as town-to-town segments */}
            <polyline
              points={TOWNS.map((t) => px(t).join(",")).join(" ")}
              fill="none"
              stroke="var(--line-strong)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* bearing line from the current fix to the destination */}
            <line
              x1={cx}
              y1={cy}
              x2={dx}
              y2={dy}
              stroke="var(--accent)"
              strokeOpacity="0.5"
              strokeWidth="1.2"
              strokeDasharray="5 5"
            />
            {/* distance already covered by the time the stop happens */}
            <line x1={cx} y1={cy} x2={fx} y2={fy} stroke="var(--alert)" strokeWidth="2.5" />

            {TOWNS.map((t) => {
              const [x, y] = px(t);
              return (
                <g key={t.name}>
                  <circle cx={x} cy={y} r="3.5" fill="var(--soft)" />
                  <text
                    x={x}
                    y={y + (t.dy ?? -12)}
                    textAnchor="middle"
                    fontSize="11.5"
                    fill="var(--body)"
                  >
                    {t.name}
                  </text>
                </g>
              );
            })}

            {/* current GPS fix */}
            <circle cx={cx} cy={cy} r="7" fill="var(--paper)" stroke="var(--accent)" strokeWidth="2" />
            <circle cx={cx} cy={cy} r="2.5" fill="var(--accent)" />

            {/* projected position and the search area around it */}
            <g style={{ transition: "transform 200ms ease" }}>
              <circle
                cx={fx}
                cy={fy}
                r="26"
                fill="rgba(255,122,89,0.10)"
                stroke="var(--alert)"
                strokeOpacity="0.6"
                strokeDasharray="3 4"
              />
              <circle cx={fx} cy={fy} r="5" fill="var(--alert)" />
            </g>
          </svg>

          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-dim">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-trace" />
              current GPS fix
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-signal" />
              projected position, where places are searched
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-6 border-t-2 border-dashed border-trace/60" />
              bearing to destination
            </span>
          </div>
        </div>

        <div className="min-w-0 p-5 border-t lg:border-t-0 border-[var(--line)] bg-[rgba(7,11,20,0.35)]">
          <div className="text-sm font-semibold text-content">
            Try it: push lunch back
          </div>
          <p className="mt-1 text-xs text-dim">
            The same great-circle math as the backend, running here.
          </p>

          <label className="mt-5 block">
            <span className="flex items-baseline justify-between text-sm text-muted">
              Delay the stop by
              <span className="font-mono text-trace tabular-nums">{delay} min</span>
            </span>
            <input
              type="range"
              min={0}
              max={180}
              step={5}
              value={delay}
              onChange={(e) => setDelay(Number(e.target.value))}
              className="range mt-2 w-full"
            />
          </label>

          <label className="mt-4 block">
            <span className="flex items-baseline justify-between text-sm text-muted">
              Average speed
              <span className="font-mono text-trace tabular-nums">{speed} km/h</span>
            </span>
            <input
              type="range"
              min={30}
              max={100}
              step={5}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="range mt-2 w-full"
            />
          </label>

          <dl className="mt-5 grid grid-cols-2 gap-px bg-[var(--line)] border border-[var(--line)] rounded-md overflow-hidden">
            {[
              { k: "bearing", v: `${bearingDeg.toFixed(1)}°` },
              { k: "distance ahead", v: `${travelled.toFixed(0)} km` },
              { k: "projected lat", v: future.lat.toFixed(4) },
              { k: "projected lng", v: future.lng.toFixed(4) },
            ].map((r) => (
              <div key={r.k} className="bg-panel px-3 py-2.5">
                <dt className="text-[11px] text-dim">{r.k}</dt>
                <dd className="font-mono text-base text-trace tabular-nums mt-0.5">
                  {r.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
