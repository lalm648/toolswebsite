import { Tabs } from "expo-router/js-tabs";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon, type IconName } from "@/ui/Icon";
import { Pop, Slider, Tap, usePlace } from "@/ui/motion";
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
        <View style={{ backgroundColor: colors.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, boxShadow: colors.raised, paddingBottom: bottom, paddingTop: 4 }}>
          <View accessibilityRole="tablist" style={{ flexDirection: "row", width: "100%", maxWidth: WIDE, alignSelf: "center" }}>
            <Marker at={state.index} of={state.routes.length} />
            {state.routes.map((route, at) => {
              const tab = TABS[route.name];
              if (!tab) return null;
              const on = state.index === at;
              const press = () => {
                const event = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
                if (!on && !event.defaultPrevented) navigateToTab(route.key);
              };
              return (
                <Tap key={route.key} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={tab.label} onPress={press} noRipple style={{ flex: 1, alignItems: "center", paddingTop: 8, paddingBottom: 8, gap: 2 }}>
                  <Pop on={on} style={{ height: 32, justifyContent: "center" }}><Icon name={tab.icon} color={on ? colors.accent : colors.soft} /></Pop>
                  <T maxFontSizeMultiplier={1.2} size={12} weight="semi" color={on ? colors.accent : colors.soft}>{tab.label}</T>
                </Tap>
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

/** The shape behind the open tab, which slides to the next one. */
function Marker({ at, of }: { at: number; of: number }) {
  const colors = useColors();
  return <Slider place={usePlace(at)} of={of} style={{ maxWidth: 64, width: 64, maxHeight: 34, marginTop: 7, borderRadius: 17, alignSelf: "center", backgroundColor: colors.tint }} />;
}
