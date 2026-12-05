export const SHOW_KEY_VISUAL: boolean = false;

export const KV_BASE = "https://img.r-expo.site/2027/brand/kv/";

export const KV_BG = "#00022E";
export const KV_RATIO = 11583 / 16384;

export type KvLayer = {
  file: string;
  left: number;
  top: number;
  width: number;
  height: number;
  enter: number;
  blink?: { duration: number; delay: number };
};

export const KV_LAYERS: KvLayer[] = [
  { file: "kv-logo-R", left: 0, top: 35.729, width: 56.875, height: 64.271, enter: 0.74 },
  { file: "kv-logo-side-full", left: 0, top: 0, width: 11.458, height: 100, enter: 0.74 },
  { file: "kv-shape-01", left: 9.375, top: 39.676, width: 13.375, height: 15.582, enter: 0.1, blink: { duration: 9, delay: 1.5 } },
  { file: "kv-shape-02", left: 43.333, top: 50.486, width: 11.542, height: 8.159, enter: 0.16, blink: { duration: 11, delay: 5 } },
  { file: "kv-shape-03", left: 15.708, top: 0, width: 25.292, height: 12.43, enter: 0.22, blink: { duration: 10, delay: 3 } },
  { file: "kv-shape-04", left: 15.833, top: 21.738, width: 10.208, height: 7.275, enter: 0.28, blink: { duration: 8, delay: 6.5 } },
  { file: "kv-shape-05", left: 55.125, top: 28.159, width: 9.958, height: 7.099, enter: 0.34, blink: { duration: 12, delay: 0.5 } },
  { file: "kv-shape-06", left: 86.75, top: 33.667, width: 9.667, height: 6.892, enter: 0.4, blink: { duration: 9.5, delay: 8 } },
  { file: "kv-shape-07", left: 92.292, top: 16.642, width: 7.708, height: 6.863, enter: 0.46, blink: { duration: 10.5, delay: 4 } },
  { file: "kv-ribbon-pink", left: 13, top: 0, width: 87, height: 46.156, enter: 0.52 },
  { file: "kv-ribbon-blue", left: 5.917, top: 38.292, width: 94.083, height: 61.708, enter: 0.58 },
  { file: "kv-logo-expo", left: 41.292, top: 48.866, width: 57.958, height: 51.105, enter: 0.74 },
];

export const KV_STAR_TRAIL_ENTER = 0.05;

export type KvDecor = {
  file: string;
  left: string;
  top: string;
  width: string;
  blink: { duration: number; delay: number };
};

export const KV_DECORS: KvDecor[] = [
  { file: "kv-shape-04", left: "8%", top: "9%", width: "clamp(44px, 4.4vw, 64px)", blink: { duration: 9, delay: 2 } },
  { file: "kv-shape-05", left: "62%", top: "14%", width: "clamp(52px, 5vw, 76px)", blink: { duration: 11, delay: 5 } },
  { file: "kv-shape-06", left: "76%", top: "42%", width: "clamp(40px, 4vw, 58px)", blink: { duration: 8.5, delay: 3.5 } },
  { file: "kv-shape-02", left: "66%", top: "76%", width: "clamp(70px, 7vw, 104px)", blink: { duration: 10, delay: 1 } },
  { file: "kv-shape-04", left: "36%", top: "90%", width: "clamp(32px, 3vw, 44px)", blink: { duration: 12, delay: 7 } },
];
