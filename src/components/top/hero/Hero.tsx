import { SHOW_KEY_VISUAL } from "@/constants/keyVisual";
import HeroKeyVisual from "./HeroKeyVisual";
import HeroPhoto from "./HeroPhoto";

export default function Hero() {
  return SHOW_KEY_VISUAL ? <HeroKeyVisual /> : <HeroPhoto />;
}
