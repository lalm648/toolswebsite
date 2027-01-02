/*
  The look of the app: Feroza, the turquoise of Baloch and Brahui jewellery. The website's Brahui pages have the same values.
  Saffron means "hear it" and rose means "saved", and they are used for nothing else. Nothing has a border: cards stand on a
  coloured page by their shadow.
*/
import { useColorScheme } from "react-native";
import { useMine } from "@/lib/kept";

const light = {
  dark: false, page: "#E2EFEF", card: "#FFFFFF", sunk: "#EEF6F6", ink: "#0C2A2E", soft: "#48656A",
  brand: "#00696E", brandTop: "#00777D", brandEnd: "#00525B", onBrand: "#FFFFFF", softOnBrand: "#DDF4F3", brandInk: "#00525B", tint: "#D2ECEB", accent: "#00656A",
  sound: "#F7B23B", onSound: "#2B1B00", soundTint: "#FDEDCF", soundInk: "#8A5300", saved: "#C2335A", good: "#12734A", goodTint: "#D8F3E3", ripple: "#0C2A2E14",
  shadow: "0px 1px 2px #0938380D, 0px 6px 18px #09383814", rowShadow: "0px 3px 10px #09383812", raised: "0px 10px 30px #09383826", brandShadow: "0px 6px 16px #00696E40", soundShadow: "0px 6px 16px #F7B23B59",
};
const dark: typeof light = {
  dark: true, page: "#081A1D", card: "#12292D", sunk: "#0C2024", ink: "#EAF6F6", soft: "#9CB9BC",
  brand: "#007B80", brandTop: "#00686E", brandEnd: "#013F47", onBrand: "#FFFFFF", softOnBrand: "#BFE6E5", brandInk: "#00525B", tint: "#183F43", accent: "#74DAD6",
  sound: "#F7B23B", onSound: "#2B1B00", soundTint: "#3B2F18", soundInk: "#FFCB73", saved: "#FF8FAB", good: "#7ADDAB", goodTint: "#123C2C", ripple: "#FFFFFF1F",
  shadow: "0px 6px 18px #00000040", rowShadow: "0px 3px 10px #00000033", raised: "0px 10px 30px #00000066", brandShadow: "0px 6px 16px #00000059", soundShadow: "0px 6px 16px #00000059",
};
export type Colors = typeof light;

export function useColors(): Colors {
  const system = useColorScheme();
  const { look } = useMine().settings;
  return (look === "auto" ? system : look) === "dark" ? dark : light;
}

export const font = { text: "PlusJakartaSans_400Regular", semi: "PlusJakartaSans_600SemiBold", bold: "PlusJakartaSans_800ExtraBold", script: "NotoNaskhArabic_400Regular", scriptBold: "NotoNaskhArabic_600SemiBold" };
export const space = 16;
/** How far the rounded foot of a screen's top lies over what scrolls under it. */
export const FOOT = 24;
/** The widest a screen's contents get, for tablets. */
export const WIDE = 640;
