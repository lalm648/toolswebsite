/*
  The look of the app. The red is the madder of Brahui needlework, and the stepped diamond (Stitch.tsx) is its pattern.
  Red fills say "Brahui" or "press"; nothing here uses red to warn.
*/
import { useColorScheme } from "react-native";
import { useMine } from "@/lib/kept";

const light = {
  dark: false, page: "#F4F4F7", card: "#FFFFFF", sunk: "#ECEDF1", line: "#E1E2E8", ink: "#17181C", soft: "#5A5E69",
  brand: "#8E1B34", onBrand: "#FFFFFF", softOnBrand: "#F6D3DB", tint: "#FBE9ED", accent: "#8E1B34", star: "#C98A00", stitch: "#F0B429", good: "#1B7A4B", goodTint: "#E2F4EA", ripple: "#17181C14",
};
const dark: typeof light = {
  dark: true, page: "#111216", card: "#1B1D23", sunk: "#25272F", line: "#2F323B", ink: "#F3F3F6", soft: "#A7ABB7",
  brand: "#74152A", onBrand: "#FFFFFF", softOnBrand: "#F0BFCA", tint: "#3A1822", accent: "#FF9DB1", star: "#F0B429", stitch: "#F0B429", good: "#6FD3A0", goodTint: "#143226", ripple: "#FFFFFF1F",
};
export type Colors = typeof light;

export function useColors(): Colors {
  const system = useColorScheme();
  const { look } = useMine().settings;
  return (look === "auto" ? system : look) === "dark" ? dark : light;
}

export const font = { text: "Figtree_400Regular", semi: "Figtree_600SemiBold", bold: "Figtree_800ExtraBold", script: "NotoNaskhArabic_400Regular", scriptBold: "NotoNaskhArabic_600SemiBold" };
export const space = 16;
/** The widest a screen's contents get, for tablets. */
export const WIDE = 640;
