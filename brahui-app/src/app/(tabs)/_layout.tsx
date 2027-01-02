import { Tabs } from "expo-router/js-tabs";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon, type IconName } from "@/ui/Icon";
import { T } from "@/ui/parts";
import { useColors, WIDE } from "@/ui/theme";

const TABS: Record<string, { label: string; icon: IconName }> = {
  index: { label: "Translate", icon: "translate" },
  dictionary: { label: "Dictionary", icon: "book" },
  phrases: { label: "Phrases", icon: "talk" },
  saved: { label: "Saved", icon: "star" },
};

export default function TabLayout() {
  const colors = useColors();
  const { bottom } = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{ headerShown: false, lazy: true, sceneStyle: { backgroundColor: colors.page }, tabBarHideOnKeyboard: true }}
      tabBar={({ state, emitter, navigateToTab }) => (
        <View style={{ backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.line, paddingBottom: bottom }}>
          <View accessibilityRole="tablist" style={{ flexDirection: "row", width: "100%", maxWidth: WIDE, alignSelf: "center" }}>
            {state.routes.map((route, at) => {
              const tab = TABS[route.name];
              if (!tab) return null;
              const on = state.index === at;
              const press = () => {
                const event = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
                if (!on && !event.defaultPrevented) navigateToTab(route.key);
              };
              return (
                <Pressable key={route.key} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={tab.label} onPress={press} android_ripple={{ color: colors.ripple, borderless: true }} style={{ flex: 1, alignItems: "center", paddingTop: 8, paddingBottom: 8, gap: 2 }}>
                  {/* A new one for dark and light: Android forgets the round corners when only the colour changes. */}
                  <View key={colors.dark ? "dark" : "light"} style={{ paddingHorizontal: 18, paddingVertical: 4, borderRadius: 16, backgroundColor: on ? colors.tint : "transparent" }}><Icon name={tab.icon} color={on ? colors.accent : colors.soft} /></View>
                  <T maxFontSizeMultiplier={1.2} size={12} weight="semi" color={on ? colors.accent : colors.soft}>{tab.label}</T>
                </Pressable>
              );
            })}
          </View>
        </View>
      )}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="dictionary" />
      <Tabs.Screen name="phrases" />
      <Tabs.Screen name="saved" />
    </Tabs>
  );
}
