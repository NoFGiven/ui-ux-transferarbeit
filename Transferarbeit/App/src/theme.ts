import { createLightTheme, type BrandVariants, type Theme } from "@fluentui/react-components";

/**
 * "Apple-like" Design-Sprache (siehe Dokumentation Teil 2, Kapitel 3.2):
 * - ein Akzent "System Blue" statt vieler Grautöne
 * - grosszügige Radien, ruhige Fläche, hoher Kontrast
 * - Systemschrift-Stapel (kein Fremd-Font-Download nötig)
 */
const brand: BrandVariants = {
  10: "#020305",
  20: "#0C1520",
  30: "#0F2137",
  40: "#0F2C4B",
  50: "#0C3760",
  60: "#054377",
  70: "#00508F",
  80: "#005DA6",
  90: "#0068B5",
  100: "#0071E3", // System Blue – primäre Akzentfarbe
  110: "#1C7EE8",
  120: "#3A8DEC",
  130: "#549BEF",
  140: "#6EAAF1",
  150: "#87B9F4",
  160: "#A0C8F6",
};

export const appleLightTheme: Theme = {
  ...createLightTheme(brand),
  fontFamilyBase:
    '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", Inter, system-ui, sans-serif',
  borderRadiusSmall: "8px",
  borderRadiusMedium: "12px",
  borderRadiusLarge: "16px",
  borderRadiusXLarge: "20px",
  colorNeutralBackground1: "#FFFFFF",
  colorNeutralBackground2: "#F5F5F7",
  colorNeutralBackground3: "#F5F5F7",
};
