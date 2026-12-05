"use client";

import { useEffect, useRef } from "react";
import styles from "./KvImages.module.css";

const CX = 2011.5;
const CY = 1704.5;
const PERIOD_MS = 200000;

const CIRCLES: { cx: number; cy: number; r: number }[] = [
  { cx: 2011.5, cy: 1704.5, r: 6 },
  { cx: 2011.5, cy: 1704.5, r: 20 },
  { cx: 2011.5, cy: 1704.5, r: 2108 },
];

const PATHS: string[] = [
  "M1939.2 1694.3A73 73 0 1 1 2081.7 1724.6",
  "M2125.0 1732.8A117 117 0 0 1 1895.9 1686.2",
  "M1846.7 1684.3A166 166 0 1 1 2171.8 1747.5",
  "M2206.6 1787.3A212 212 0 0 1 1814.9 1625.1",
  "M1757.4 1659.7A258 258 0 1 1 2261.8 1766.9",
  "M2275.6 1850.9A302 302 0 0 1 1747.4 1558.1",
  "M1664.8 1643.4A352 352 0 1 1 2353.0 1789.7",
  "M2359.5 1913.6A406 406 0 1 1 1687.3 1460.2",
  "M2397.6 1579.0A406 406 0 0 1 2397.6 1830.0",
  "M1550.1 1614.8A470 470 0 1 1 2396.5 1974.1",
  "M2396.9 1319.1A545 545 0 1 1 1606.5 1339.8",
  "M1395.0 1595.8A626 626 0 1 1 2396.9 2197.8",
  "M2401.5 1104.0A716 716 0 1 1 1505.2 1198.2",
  "M1205.6 1547.8A821 821 0 1 1 2396.9 2429.4",
  "M2403.7 863.4A928 928 0 1 1 1378.6 1025.8",
  "M1000.4 1508.0A1030 1030 0 1 1 2397.3 2659.5",
  "M2405.5 622.0A1152 1152 0 1 1 1255.7 835.1",
  "M757.0 1460.6A1278 1278 0 1 1 2406.4 2920.0",
  "M2404.8 332.8A1427 1427 0 1 1 1152.7 564.8",
  "M483.1 1407.4A1557 1557 0 1 1 2388.2 3215.3",
  "M1741.8 1.7A1724 1724 0 0 1 2281.2 1.7",
  "M2399.3 24.7A1724 1724 0 1 1 1123.6 226.7",
  "M129.7 1338.7A1917 1917 0 1 1 1111.5 3397.1",
  "M-275.7 1259.9A2330 2330 0 1 1 811.5 3701.7",
  "M2457.8 -826.5A2570 2570 0 1 1 726.5 -521.2",
  "M-766.5 1164.5A2830 2830 0 1 1 154.9 3840.3",
  "M2282.6 -1393.7A3110 3110 0 1 1 456.5 -988.8",
  "M-1345.7 1051.9A3420 3420 0 1 1 -448.6 4080.2",
  "M2011.5 -2055.5A3760 3760 0 1 1 131.5 -1551.8",
];

export default function StarTrail() {
  const groupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const root = document.documentElement;
    let frame = 0;
    const tick = (now: number) => {
      if (root.dataset.heroVisible !== "false") {
        const angle = -((now % PERIOD_MS) / PERIOD_MS) * 360;
        group.setAttribute("transform", `rotate(${angle} ${CX} ${CY})`);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className={styles.starFade}>
      <svg
        className={styles.starTrail}
        viewBox="0 0 2400 3395"
        preserveAspectRatio="none"
        overflow="visible"
        aria-hidden="true"
      >
        <g
          ref={groupRef}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={1.1}
          strokeLinecap="round"
        >
          {CIRCLES.map((c) => (
            <circle
              key={c.r}
              cx={c.cx}
              cy={c.cy}
              r={c.r}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {PATHS.map((d) => (
            <path key={d} d={d} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      </svg>
    </div>
  );
}
