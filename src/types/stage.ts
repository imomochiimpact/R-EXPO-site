import type { AccentTone } from "./tone";

export type StageShapeType = "circle" | "square" | "triangle" | "semicircle";

export type StageShapePaths = { solid: string; outline: string };

export type Stage = {
  num: string;
  name: string;
  tone: AccentTone;
  shape: StageShapeType;
  catch: string;
  description: string;
  programs: string[];
  photo: { src: string; label: string; past?: boolean };
};
