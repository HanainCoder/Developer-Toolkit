import {
  Braces,
  Fingerprint,
  Palette,
  Binary,
  type LucideIcon,
} from "lucide-react";

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  path: string;
  icon: LucideIcon;
}

export const tools: Tool[] = [
  {
    id: "json",
    name: "JSON Formatter",
    description:
      "Format, minify and validate JSON with readable error messages.",
    category: "Data",
    path: "/tools/json",
    icon: Braces,
  },
  {
    id: "uuid",
    name: "UUID Generator",
    description:
      "Generate secure random UUIDs locally without sending data anywhere.",
    category: "Generators",
    path: "/tools/uuid",
    icon: Fingerprint,
  },
  {
    id: "base64",
    name: "Base64 Encoder",
    description:
      "Encode and decode Base64 values with full UTF-8 support.",
    category: "Encoding",
    path: "/tools/base64",
    icon: Binary,
  },
  {
    id: "color",
    name: "Color Converter",
    description:
      "Convert between HEX, RGB and HSL with a live color preview.",
    category: "Colors",
    path: "/tools/color",
    icon: Palette,
  },
];