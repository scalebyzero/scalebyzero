import {
  Bot,
  Cable,
  Globe,
  Layers,
  Palette,
  Plug,
  Rocket,
  Smartphone,
  Sparkles,
  TrendingUp,
  Workflow,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import type { IconKey } from "@/types/content";

const ICONS: Record<IconKey, LucideIcon> = {
  globe: Globe,
  smartphone: Smartphone,
  bot: Bot,
  cable: Cable,
  palette: Palette,
  plug: Plug,
  workflow: Workflow,
  sparkles: Sparkles,
  layers: Layers,
  rocket: Rocket,
  trending: TrendingUp,
};

/** Renders an icon by content key, so content files stay free of component imports. */
export function Icon({ name, ...props }: { name: IconKey } & LucideProps) {
  const Component = ICONS[name];
  return <Component aria-hidden strokeWidth={1.5} {...props} />;
}
