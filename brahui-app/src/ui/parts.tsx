import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { ScrollView, Text, View, type StyleProp, type TextProps, type ScrollViewInstance, type ScrollViewProps, type TextStyle, type ViewStyle } from "react-native";
import { router, type Href } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { play, stop, useSoundState, type Sound } from "@/lib/sound";
import { Icon, type IconName } from "./Icon";
import { Fill } from "./Fill";
import { Bars, Pop, Rise, Slider, Tap, Under, usePlace } from "./motion";
import { font, FOOT, space, useColors, WIDE } from "./theme";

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
  return <View style={[{ backgroundColor: colors.card, borderRadius: 20, padding: space, boxShadow: colors.shadow }, style]}>{children}</View>;
}
/** Rows, each on its own card. Every list of words, phrases and links is this. */
export const List = ({ children }: { children: ReactNode }) => <View style={{ gap: 8 }}>{children}</View>;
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
  return <ScrollView keyboardShouldPersistTaps="handled" {...rest} style={{ marginTop: -FOOT }} contentContainerStyle={{ padding: space, paddingTop: FOOT + space, paddingBottom: 32 + (inTabs ? 0 : bottom), gap: 12, width: "100%", maxWidth: WIDE, alignSelf: "center" }}>{children}</ScrollView>;
}
/** A part of a screen with its name above it. */
export const Section = ({ title, right, at = 0, children }: { title: string; right?: ReactNode; at?: number; children: ReactNode }) => <Rise at={at}><Heading right={right}>{title}</Heading>{children}</Rise>;

export function Heading({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return <View style={{ flexDirection: "row", alignItems: "center", minHeight: 48, paddingHorizontal: 4 }}><T accessibilityRole="header" weight="bold" size={18} style={{ flex: 1 }}>{children}</T>{right}</View>;
}

export function IconButton({ name, label, onPress, color, filled, size = 24, selected }: { name: IconName; label: string; onPress: () => void; color?: string; filled?: boolean; size?: number; selected?: boolean }) {
  const colors = useColors();
  return (
    <Tap deep={0.86} accessibilityRole="button" accessibilityLabel={label} accessibilityState={selected === undefined ? undefined : { selected }} onPress={onPress} android_ripple={{ color: colors.ripple, borderless: true, radius: 24 }}
      style={{ width: 48, height: 48, alignItems: "center", justifyContent: "center" }}>
      <Icon name={name} color={color ?? colors.soft} filled={filled} size={size} />
    </Tap>
  );
}
export function CopyButton({ text, color }: { text: string; color?: string }) {
  const [copied, setCopied] = useState(false);
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(wait.current), []);
  return <Pop on={copied}><IconButton name={copied ? "done" : "copy"} label={copied ? "Copied" : "Copy"} color={color} onPress={() => { Clipboard.setStringAsync(text).then(() => { setCopied(true); wait.current = setTimeout(() => setCopied(false), 1500); }).catch(() => {}); }} /></Pop>;
}
export function StarButton({ on, onPress, color, what }: { on: boolean; onPress: () => void; color?: string; what: string }) {
  const colors = useColors();
  return <Pop on={on}><IconButton name="star" label={on ? `Remove ${what} from Saved` : `Save ${what}`} selected={on} filled={on} color={on ? (color ? "#FFB3C6" : colors.saved) : color} onPress={onPress} /></Pop>;
}

/** `inside` stands in a card, and without it on the page. */
export function Chip({ children, on, onPress, label, icon, inside }: { children: ReactNode; on?: boolean; onPress: () => void; label?: string; icon?: IconName; inside?: boolean }) {
  const colors = useColors();
  return (
    <Tap deep={0.94} accessibilityRole="button" accessibilityLabel={label} accessibilityState={on === undefined ? undefined : { selected: on }} onPress={onPress}
      style={{ minHeight: 44, minWidth: 44, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 8, gap: 8, flexDirection: icon ? "row" : "column", alignItems: icon ? "center" : undefined, justifyContent: "center", overflow: "hidden", backgroundColor: on ? colors.brand : inside ? colors.sunk : colors.card, boxShadow: on ? colors.brandShadow : inside ? undefined : colors.rowShadow }}>
      {icon ? <Icon name={icon} size={20} color={colors.accent} /> : null}
      {typeof children === "string" ? <T weight="semi" size={15} color={on ? colors.onBrand : colors.ink} style={{ textAlign: "center" }}>{children}</T> : children}
    </Tap>
  );
}
/** One of two or three. On the top of a screen, or in a card. The chosen shape slides. */
export function Segments<Id extends string>({ items, now, choose, onBrand, name }: { items: ReadonlyArray<{ id: Id; text: string; script?: boolean; label?: string }>; now: Id; choose: (id: Id) => void; onBrand?: boolean; name: string }) {
  const colors = useColors();
  const place = usePlace(items.findIndex(({ id }) => id === now));
  const ink = (on: boolean) => (onBrand ? (on ? colors.brandInk : colors.onBrand) : on ? colors.onBrand : colors.ink);
  return (
    <View accessibilityLabel={name} style={{ flexGrow: 1, flexShrink: 1, backgroundColor: onBrand ? "#00000030" : colors.sunk, borderRadius: 16, padding: 4 }}>
      <View style={{ flexDirection: "row" }}>
        <Slider place={place} of={items.length} style={{ borderRadius: 12, backgroundColor: onBrand ? "#FFFFFF" : colors.brand, boxShadow: "0px 2px 8px #00000026" }} />
        {items.map(({ id, text, script, label = text }, at) => {
          const on = id === now;
          const word = (chosen: boolean) => (script ? <Script size={17} bold={chosen} style={{ lineHeight: 30, textAlign: "center" }} color={ink(chosen)}>{text}</Script> : <T weight="semi" maxFontSizeMultiplier={1.25} numberOfLines={1} color={ink(chosen)}>{text}</T>);
          return (
            <Tap key={id} noRipple accessibilityRole="button" accessibilityState={{ selected: on }} accessibilityLabel={label} onPress={() => { if (!on) choose(id); }} style={{ flex: 1, minHeight: 44, paddingHorizontal: 4, alignItems: "center", justifyContent: "center" }}>
              <Under place={place} at={at} chosen={word(true)} other={word(false)} />
            </Tap>
          );
        })}
      </View>
    </View>
  );
}
/** `sound` plays something, so it is saffron. */
export function Button({ children, onPress, icon, quiet, sound, wide }: { children: string; onPress: () => void; icon?: IconName; quiet?: boolean; sound?: boolean; wide?: boolean }) {
  const colors = useColors();
  const ink = sound ? colors.onSound : quiet ? colors.accent : colors.onBrand;
  return (
    <Tap accessibilityRole="button" onPress={onPress}
      style={{ minHeight: 50, borderRadius: 16, paddingHorizontal: 20, paddingVertical: 8, flexDirection: "row", gap: 8, alignItems: "center", justifyContent: "center", overflow: "hidden", alignSelf: wide ? "stretch" : "flex-start", backgroundColor: sound ? colors.sound : quiet ? colors.tint : colors.brand, boxShadow: sound ? colors.soundShadow : quiet ? undefined : colors.brandShadow }}>
      {icon ? <Icon name={icon} color={ink} size={20} filled={icon === "play" || icon === "stop"} /> : null}
      <T weight="semi" color={ink} style={{ flexShrink: 1, textAlign: "center" }}>{children}</T>
    </Tap>
  );
}

/** The round button beside a word. A second press stops it. */
export function Listen({ id, sound, word, big, rate, quiet }: { id: string; sound: Sound | null; word: string; big?: string; rate?: number; quiet?: boolean }) {
  const colors = useColors();
  const state = useSoundState(id);
  if (!sound) return big ? null : <View style={{ width: 48 }} />;
  const busy = state === "making" || state === "playing";
  const press = () => { if (busy) stop(); else void play([{ id, sound }], rate); };
  const label = state === "failed" ? `${word} did not play. Try again` : busy ? "Stop" : `Listen to ${word}${rate ? " slowly" : ""}`;
  if (big) {
    const ink = quiet ? "#FFFFFF" : colors.onSound;
    return (
      <Tap accessibilityRole="button" accessibilityLabel={label} onPress={press}
        style={{ minHeight: 50, minWidth: 116, borderRadius: 16, paddingLeft: 16, paddingRight: 20, flexDirection: "row", gap: 8, alignItems: "center", justifyContent: "center", overflow: "hidden", backgroundColor: quiet ? "#FFFFFF26" : colors.sound, boxShadow: quiet ? undefined : colors.soundShadow }}>
        {busy ? <Bars color={ink} size={20} low={state === "making"} /> : <Icon name="play" filled color={ink} size={20} />}
        <T weight="semi" color={ink}>{state === "failed" ? "Try again" : busy ? "Stop" : big}</T>
      </Tap>
    );
  }
  return (
    <Tap deep={0.86} noRipple accessibilityRole="button" accessibilityLabel={label} onPress={press} hitSlop={4} style={{ width: 48, height: 48, alignItems: "center", justifyContent: "center" }}>
      <View style={{ width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center", backgroundColor: busy ? colors.sound : colors.soundTint }}>
        {busy ? <Bars color={colors.onSound} low={state === "making"} /> : <Icon name={state === "failed" ? "close" : "play"} filled={state !== "failed"} color={colors.soundInk} size={18} />}
      </View>
    </Tap>
  );
}
/** Said once under a screen's sounds, when the last one did not come. */
export const NO_SOUND = "That sound is not on your phone yet. Connect to the internet and press play again.";

/** Leaves a screen that stands on top of another one. */
export function Leave({ to, name = "back", label = "Back" }: { to: Href; name?: IconName; label?: string }) {
  const colors = useColors();
  return <IconButton name={name} label={label} color={colors.onBrand} onPress={() => (router.canGoBack() ? router.back() : router.replace(to))} />;
}

/** The turquoise top of a screen. `plain` joins what is under it, until that has scrolled away. */
export function Top({ title, children, left, right, plain }: { plain?: boolean; title?: ReactNode; children?: ReactNode; left?: ReactNode; right?: ReactNode }) {
  const colors = useColors();
  const { top } = useSafeAreaInsets();
  return (
    <View style={{ zIndex: 1, backgroundColor: colors.brandTop, paddingTop: top, borderBottomLeftRadius: plain ? 0 : 28, borderBottomRightRadius: plain ? 0 : 28, boxShadow: plain ? undefined : colors.raised }}>
      {plain ? null : <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden", borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }}><Fill /></View>}
      <View style={{ width: "100%", maxWidth: WIDE, alignSelf: "center", paddingBottom: plain ? 0 : 8 }}>
        <View style={{ minHeight: 56, flexDirection: "row", alignItems: "center", paddingLeft: left ? 4 : space + 4, paddingRight: right ? 4 : space }}>
          {left}
          {typeof title === "string" ? <T accessibilityRole="header" weight="bold" size={23} color={colors.onBrand} numberOfLines={1} style={{ flex: 1, letterSpacing: -0.3 }}>{title}</T> : title ?? <View style={{ flex: 1 }} />}
          {right}
        </View>
        {children}
      </View>
    </View>
  );
}
