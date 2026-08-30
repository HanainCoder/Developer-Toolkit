import type { LucideIcon } from "lucide-react";

export type ToolId = "json" | "uuid" | "base64" | "color";

export interface Tool {
  id: ToolId;
  name: string;
  description: string;
  path: string;
  icon: LucideIcon;
}