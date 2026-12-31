import { useEffect } from "react";
import { Stack, ThemeProvider, DarkTheme, DefaultTheme } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SystemUI from "expo-system-ui";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { askForNewer } from "@/lib/words";
import { useFontsReady } from "@/ui/fonts";
import { useColors } from "@/ui/theme";

export const unstable_settings = { anchor: "(tabs)" };

export default function Layout() {
  const colors = useColors();
  const ready = useFontsReady();
  useEffect(() => { SystemUI.setBackgroundColorAsync(colors.page).catch(() => {}); }, [colors.page]);
  // Long after the first screen is drawn, so it never competes with it.
  useEffect(() => { const wait = setTimeout(() => { askForNewer().catch(() => {}); }, 8000); return () => clearTimeout(wait); }, []);
  if (!ready) return null;
  const base = colors.dark ? DarkTheme : DefaultTheme;
  return (
    <SafeAreaProvider>
      <ThemeProvider value={{ ...base, colors: { ...base.colors, background: colors.page, card: colors.card, text: colors.ink, border: colors.line, primary: colors.accent } }}>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false, animation: "fade_from_bottom", contentStyle: { backgroundColor: colors.page } }} />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
