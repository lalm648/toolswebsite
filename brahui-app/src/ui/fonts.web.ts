import { useFonts } from "expo-font";
export const useFontsReady = () => useFonts({
  Figtree_400Regular: require("@expo-google-fonts/figtree/400Regular/Figtree_400Regular.ttf"),
  Figtree_600SemiBold: require("@expo-google-fonts/figtree/600SemiBold/Figtree_600SemiBold.ttf"),
  Figtree_800ExtraBold: require("@expo-google-fonts/figtree/800ExtraBold/Figtree_800ExtraBold.ttf"),
  NotoNaskhArabic_400Regular: require("@expo-google-fonts/noto-naskh-arabic/400Regular/NotoNaskhArabic_400Regular.ttf"),
  NotoNaskhArabic_600SemiBold: require("@expo-google-fonts/noto-naskh-arabic/600SemiBold/NotoNaskhArabic_600SemiBold.ttf"),
})[0];
