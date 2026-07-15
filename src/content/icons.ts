import type { LucideIcon } from "lucide-react";
import {
  Briefcase,
  Building2,
  Check,
  Copyright,
  FilePen,
  FileText,
  Gavel,
  Home,
  Lock,
  MessageSquare,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";

export const icons = {
  Briefcase,
  Building2,
  Check,
  Copyright,
  FilePen,
  FileText,
  Gavel,
  Home,
  Lock,
  MessageSquare,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} as const satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function getIcon(name: IconName): LucideIcon {
  return icons[name];
}
