import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { Pressable, ScrollView, Text, View, type StyleProp, type TextProps, type ScrollViewInstance, type ScrollViewProps, type TextStyle, type ViewStyle } from "react-native";
import { router, type Href } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { play, stop, useSoundState, type Sound } from "@/lib/sound";
import { Icon, type IconName } from "./Icon";
import { Stitch } from "./Stitch";
import { font, space, useColors, WIDE } from "./theme";

type Say = TextProps & { size?: number; weight?: "text" | "semi" | "bold"; color?: string; style?: StyleProp<TextStyle> };
export function T({ size = 16, weight = "text", color, style, ...rest }: Say) {
  const colors = useColors();
  return <Text maxFontSizeMultiplier={1.5} {...rest} style={[{ fontFamily: font[weight], fontSize: size, lineHeight: Math.round(size * 1.4), color: color ?? colors.ink }, style]} />;
}
/** Brahui or Urdu in its own script. The lines are tall, so that the marks above and below are not cut. */
export function Script({ size = 20, bold = false, color, style, ...rest }: Omit<Say, "weight"> & { bold?: boolean }) {
  const colors = useColors();
  return <Text maxFontSizeMultiplier={1.4} {...rest} style={[{ fontFamily: bold ? font.scriptBold : font.script, fontSize: size, lineHeight: Math.round(size * 1.85), color: color ?? colors.ink, writingDirection: "rtl", textAlign: "right" }, style]} />;
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const colors = useColors();
  return <View style={[{ backgroundColor: colors.card, borderRadius: 20, padding: space, borderWidth: colors.dark ? 1 : 0, borderColor: colors.line }, style]}>{children}</View>;
}
/** Rows in one card, edge to edge. Every list of words, phrases and links is this. */
export const List = ({ children }: { children: ReactNode }) => <Card style={{ padding: 0, overflow: "hidden" }}>{children}</Card>;
/** What stands in a list's place when there is nothing in it. */
export function Empty({ icon, title, children }: { icon: IconName; title: string; children?: string }) {
  const colors = useColors();
  return (
    <Card style={{ alignItems: "center", gap: 6, paddingVertical: 32 }}>
      <View style={{ width: 64, height: 64, borderRadius: 32, marginBottom: 6, alignItems: "center", justifyContent: "center", backgroundColor: colors.tint }}><Icon name={icon} size={30} color={colors.accent} /></View>
      <T weight="semi" size={18} style={{ textAlign: "center" }}>{title}</T>
      {children ? <T color={colors.soft} style={{ textAlign: "center", maxWidth: 290 }}>{children}</T> : null}
    </Card>
  );
}
/** What is under a screen's red top. Every screen has the same margins. */
export function Page({ children, inTabs, ...rest }: { children: ReactNode; inTabs?: boolean } & Omit<ScrollViewProps, "contentContainerStyle"> & { ref?: Ref<ScrollViewInstance> }) {
  const { bottom } = useSafeAreaInsets();
  return <ScrollView keyboardShouldPersistTaps="handled" {...rest} contentContainerStyle={{ padding: space, paddingBottom: 32 + (inTabs ? 0 : bottom), gap: 12, width: "100%", maxWidth: WIDE, alignSelf: "center" }}>{children}</ScrollView>;
}
/** A part of a screen with its name above it. */
export const Section = ({ title, right, children }: { title: string; right?: ReactNode; children: ReactNode }) => <View><Heading right={right}>{title}</Heading>{children}</View>;

export function Heading({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return <View style={{ flexDirection: "row", alignItems: "center", minHeight: 48, paddingHorizontal: 4 }}><T accessibilityRole="header" weight="bold" size={18} style={{ flex: 1 }}>{children}</T>{right}</View>;
}

export function IconButton({ name, label, onPress, color, filled, size = 24, selected }: { name: IconName; label: string; onPress: () => void; color?: string; filled?: boolean; size?: number; selected?: boolean }) {
  const colors = useColors();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={selected === undefined ? undefined : { selected }} onPress={onPress} android_ripple={{ color: colors.ripple, borderless: true, radius: 24 }}
      style={({ pressed }) => ({ width: 48, height: 48, alignItems: "center", justifyContent: "center", opacity: pressed ? 0.7 : 1 })}>
      <Icon name={name} color={color ?? colors.soft} filled={filled} size={size} />
    </Pressable>
  );
}
export function CopyButton({ text, color }: { text: string; color?: string }) {
  const [copied, setCopied] = useState(false);
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(wait.current), []);
  return <IconButton name={copied ? "done" : "copy"} label={copied ? "Copied" : "Copy"} color={color} onPress={() => { Clipboard.setStringAsync(text).then(() => { setCopied(true); wait.current = setTimeout(() => setCopied(false), 1500); }).catch(() => {}); }} />;
}
export function StarButton({ on, onPress, color, what }: { on: boolean; onPress: () => void; color?: string; what: string }) {
  const colors = useColors();
  return <IconButton name="star" label={on ? `Remove ${what} from Saved` : `Save ${what}`} selected={on} filled={on} color={on ? (color ? colors.stitch : colors.star) : color} onPress={onPress} />;
}

export function Chip({ children, on, onPress, label }: { children: ReactNode; on?: boolean; onPress: () => void; label?: string }) {
  const colors = useColors();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={on === undefined ? undefined : { selected: on }} onPress={onPress} android_ripple={{ color: colors.ripple }}
      style={{ minHeight: 44, minWidth: 44, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 8, justifyContent: "center", overflow: "hidden", backgroundColor: on ? colors.brand : colors.card, borderWidth: 1, borderColor: on ? colors.brand : colors.line }}>
      {typeof children === "string" ? <T weight="semi" size={15} color={on ? colors.onBrand : colors.ink} style={{ textAlign: "center" }}>{children}</T> : children}
    </Pressable>
  );
}
/** One of two or three. On the red top of a screen, or in a card. */
export function Segments<Id extends string>({ items, now, choose, onBrand, name }: { items: ReadonlyArray<{ id: Id; text: string; script?: boolean; label?: string }>; now: Id; choose: (id: Id) => void; onBrand?: boolean; name: string }) {
  const colors = useColors();
  const ink = (on: boolean) => (onBrand ? (on ? "#8E1B34" : colors.onBrand) : on ? colors.onBrand : colors.ink);
  return (
    <View accessibilityLabel={name} style={{ flexGrow: 1, flexShrink: 1, flexDirection: "row", backgroundColor: onBrand ? "#00000033" : colors.sunk, borderRadius: 16, padding: 4 }}>
      {items.map(({ id, text, script, label }) => {
        const on = id === now;
        return (
          <Pressable key={id} accessibilityRole="button" accessibilityState={{ selected: on }} accessibilityLabel={label} onPress={() => { if (!on) choose(id); }}
            style={{ flex: 1, minHeight: 44, borderRadius: 12, paddingHorizontal: 4, alignItems: "center", justifyContent: "center", backgroundColor: on ? (onBrand ? "#FFFFFF" : colors.brand) : "transparent" }}>
            {script ? <Script size={17} bold={on} style={{ lineHeight: 30, textAlign: "center" }} color={ink(on)}>{text}</Script> : <T weight="semi" maxFontSizeMultiplier={1.25} numberOfLines={1} color={ink(on)}>{text}</T>}
          </Pressable>
        );
      })}
    </View>
  );
}
export function Button({ children, onPress, icon, quiet, wide }: { children: string; onPress: () => void; icon?: IconName; quiet?: boolean; wide?: boolean }) {
  const colors = useColors();
  const ink = quiet ? colors.accent : colors.onBrand;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} android_ripple={{ color: colors.ripple }}
      style={{ minHeight: 48, borderRadius: 16, paddingHorizontal: 20, paddingVertical: 8, flexDirection: "row", gap: 8, alignItems: "center", justifyContent: "center", overflow: "hidden", alignSelf: wide ? "stretch" : "flex-start", backgroundColor: quiet ? colors.tint : colors.brand }}>
      {icon ? <Icon name={icon} color={ink} size={20} filled={icon === "play" || icon === "stop"} /> : null}
      <T weight="semi" color={ink} style={{ flexShrink: 1, textAlign: "center" }}>{children}</T>
    </Pressable>
  );
}

/** The round button beside a word. A second press stops it. */
export function Listen({ id, sound, word, big, rate, onBrand }: { id: string; sound: Sound | null; word: string; big?: string; rate?: number; onBrand?: boolean }) {
  const colors = useColors();
  const state = useSoundState(id);
  if (!sound) return big ? null : <View style={{ width: 48 }} />;
  const busy = state === "making" || state === "playing";
  const press = () => { if (busy) stop(); else void play([{ id, sound }], rate); };
  const label = state === "failed" ? `${word} did not play. Try again` : busy ? "Stop" : `Listen to ${word}${rate ? " slowly" : ""}`;
  if (big) {
    const ink = onBrand ? "#8E1B34" : colors.onBrand;
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={press} android_ripple={{ color: colors.ripple }}
        style={{ minHeight: 48, minWidth: 108, borderRadius: 16, paddingLeft: 14, paddingRight: 20, flexDirection: "row", gap: 6, alignItems: "center", justifyContent: "center", overflow: "hidden", backgroundColor: onBrand ? "#FFFFFF" : colors.brand, opacity: state === "making" ? 0.75 : 1 }}>
        <Icon name={busy ? "stop" : "play"} filled color={ink} size={22} />
        <T weight="semi" color={ink}>{state === "failed" ? "Try again" : busy ? "Stop" : big}</T>
      </Pressable>
    );
  }
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={press} hitSlop={4} style={{ width: 48, height: 48, alignItems: "center", justifyContent: "center" }}>
      <View style={{ width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center", backgroundColor: busy ? colors.brand : colors.tint, opacity: state === "making" ? 0.6 : 1 }}>
        <Icon name={state === "failed" ? "close" : busy ? "stop" : "play"} filled={state !== "failed"} color={busy ? colors.onBrand : colors.accent} size={18} />
      </View>
    </Pressable>
  );
}
/** Said once under a screen's sounds, when the last one did not come. */
export const NO_SOUND = "That sound is not on your phone yet. Connect to the internet and press play again.";

/** Leaves a screen that stands on top of another one. */
export function Leave({ to, name = "back", label = "Back" }: { to: Href; name?: IconName; label?: string }) {
  const colors = useColors();
  return <IconButton name={name} label={label} color={colors.onBrand} onPress={() => (router.canGoBack() ? router.back() : router.replace(to))} />;
}

/** The red top of a screen. */
export function Top({ title, children, left, right, plain }: { plain?: boolean; title?: ReactNode; children?: ReactNode; left?: ReactNode; right?: ReactNode }) {
  const colors = useColors();
  const { top } = useSafeAreaInsets();
  return (
    <View style={{ backgroundColor: colors.brand, paddingTop: top }}>
      <View style={{ width: "100%", maxWidth: WIDE, alignSelf: "center" }}>
        <View style={{ minHeight: 56, flexDirection: "row", alignItems: "center", paddingLeft: left ? 4 : space + 4, paddingRight: right ? 4 : space }}>
          {left}
          {typeof title === "string" ? <T accessibilityRole="header" weight="bold" size={22} color={colors.onBrand} numberOfLines={1} style={{ flex: 1 }}>{title}</T> : title ?? <View style={{ flex: 1 }} />}
          {right}
        </View>
        {children}
      </View>
      {plain ? null : <Stitch />}
    </View>
  );
}
