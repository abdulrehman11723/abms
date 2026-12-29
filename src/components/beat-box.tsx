"use client";

import { HeartPulse } from "lucide-react";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import css from "./beat-box.module.css";

const sides = [0, 1, 2, 3];
const heart = "M50 86 14 47C1 32 8 8 28 8c11 0 19 7 22 15C53 15 61 8 72 8c20 0 27 24 14 39Z";
const pulse = "M-4 46h33l7-13 9 30 9-41 8 31 5-7h37";
const side = (i: number) => ({ "--i": i }) as CSSProperties;

/** Wide, faint strokes under a thin bright one look like light around a neon tube. Stacked copies give it thickness. */
function Heart() {
  return (
    <div className={css.beat}>
      {[-0.5, -0.3, -0.1, 0.1, 0.3].map((z) => (
        <svg key={z} viewBox="0 0 100 92" style={{ transform: `translateZ(${z}em)` }}>
          <path d={heart} stroke="#ff8a00" strokeWidth={5} />
        </svg>
      ))}
      <svg viewBox="0 0 100 92" style={{ transform: "translateZ(0.5em)" }}>
        <path d={heart} fill="#2a0303" fillOpacity={0.75} />
        <path d={heart} stroke="#ff8a00" strokeOpacity={0.16} strokeWidth={18} />
        <path d={heart} stroke="#ff8a00" strokeOpacity={0.35} strokeWidth={11} />
        <path d={heart} stroke="#ffe2ab" strokeWidth={4.5} />
        <path d={pulse} pathLength={1} className={css.ecg} stroke="#ff8a00" strokeOpacity={0.4} strokeWidth={9} />
        <path d={pulse} pathLength={1} className={css.ecg} stroke="#fff" strokeWidth={3.5} />
      </svg>
    </div>
  );
}

function Bow({ turn }: { turn: number }) {
  return (
    <svg className={css.bow} viewBox="0 0 200 112" style={{ transform: `rotateY(${turn}deg)` }}>
      <defs>
        <linearGradient id={`bow${turn}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0b0" />
          <stop offset="0.45" stopColor="#ffbf2e" />
          <stop offset="1" stopColor="#b8650a" />
        </linearGradient>
      </defs>
      <g fill={`url(#bow${turn})`} stroke="#8a4a05" strokeWidth={1.5} strokeLinejoin="round">
        <path d="M92 84C70 92 52 100 34 112l2-17-17-3c22-12 44-20 70-22Z" />
        <path d="M108 84c22 8 40 16 58 28l-2-17 17-3c-22-12-44-20-70-22Z" />
        <path d="M98 78C70 84 16 74 14 40 13 14 44 4 64 20c18 14 30 38 34 58Z" />
        <path d="M102 78c28 6 82-4 84-38 1-26-30-36-50-20-18 14-30 38-34 58Z" />
      </g>
      <path d="M90 70C66 70 34 62 33 42c-1-14 16-18 27-9 14 11 24 24 30 37Z" fill="#8a3d04" />
      <path d="M110 70c24 0 56-8 57-28 1-14-16-18-27-9-14 11-24 24-30 37Z" fill="#8a3d04" />
      <rect x="85" y="60" width="30" height="30" rx="9" fill={`url(#bow${turn})`} stroke="#8a4a05" strokeWidth={1.5} />
    </svg>
  );
}

/** A gift box that turns when it is dragged and opens when it is tapped. Decoration only, so screen readers skip it. */
export function BeatBox() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const turn = useRef({ x: -20, y: -45, moved: 0 });

  function move(e: PointerEvent) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const t = turn.current;
    t.moved += Math.abs(e.movementX) + Math.abs(e.movementY);
    t.y += e.movementX * 0.5;
    t.x = Math.max(-45, Math.min(5, t.x - e.movementY * 0.3));
    box.current?.style.setProperty("--ry", `${t.y}deg`);
    box.current?.style.setProperty("--rx", `${t.x}deg`);
  }

  return (
    <div
      aria-hidden="true"
      className={`${css.stage} ${open ? css.open : ""}`}
      onPointerDown={(e) => {
        turn.current.moved = 0;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={move}
      onClick={() => turn.current.moved < 8 && setOpen(!open)}
    >
      <div className={css.motion}>
        <div ref={box} className={css.box}>
          <div className={css.floor} />
          <div className={css.body}>
            {sides.map((i) => (
              <div key={i} className={css.side} style={side(i)}>
                <div className={css.ribbon} />
                <div className={css.seal}>
                  <HeartPulse strokeWidth={2} />
                </div>
              </div>
            ))}
          </div>
          <div className={css.light} />
          <div className={css.heart}>
            <Heart />
          </div>
          <div className={css.lid}>
            <div className={css.hover}>
              {sides.map((i) => (
                <div key={i} className={css.side} style={side(i)}>
                  <div className={css.ribbon} />
                  <div className={`${css.name} slant`}>
                    <span>BEAT</span>
                    <span>ABMS</span>
                  </div>
                </div>
              ))}
              <div className={css.under} />
              <div className={css.top}>
                <div className={css.ribbon} />
                <div className={css.across} />
              </div>
              <Bow turn={14} />
              <Bow turn={76} />
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} className={css.spark} style={{ left: `${8 + ((i * 37) % 84)}%`, animationDelay: `${-(i * 0.83) % 4.5}s` }} />
        ))}
      </div>
    </div>
  );
}
