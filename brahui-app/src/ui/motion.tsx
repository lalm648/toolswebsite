/*
  How things move. Nothing loops but the bars of a playing sound, and nothing moves for people who turned animations off
  on their phone. React Native's own animations do it all, so the app carries no library for it.
*/
import { useEffect, useState, type ReactNode } from "react";
import { AccessibilityInfo, Animated, Easing, Platform, Pressable, View, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import { useColors } from "./theme";

const native = Platform.OS !== "web";
const ease = Easing.bezier(0.2, 0.8, 0.2, 1);
let still = false;
AccessibilityInfo.isReduceMotionEnabled().then((on) => { still = on; }, () => {});
AccessibilityInfo.addEventListener("reduceMotionChanged", (on) => { still = on; });

const useValue = (start: number) => useState(() => new Animated.Value(start))[0];
export const slide = (value: Animated.Value, toValue: number, duration = 260) => { if (still) value.setValue(toValue); else Animated.timing(value, { toValue, duration, easing: ease, useNativeDriver: native }).start(); };
const spring = (value: Animated.Value, toValue: number) => Animated.spring(value, { toValue, speed: 22, bounciness: 9, useNativeDriver: native });

const Pressed = Animated.createAnimatedComponent(Pressable);
/** Everything that can be pressed. It gives a little under the finger. */
export function Tap({ style, children, onPressIn, onPressOut, deep = 0.97, noRipple, ...rest }: Omit<PressableProps, "style" | "children"> & { style?: StyleProp<ViewStyle>; children?: ReactNode; deep?: number; /** For what shows it was pressed in another way. */ noRipple?: boolean }) {
  const colors = useColors();
  const size = useValue(1);
  return (
    <Pressed android_ripple={noRipple ? undefined : { color: colors.ripple }} {...rest}
      onPressIn={(event) => { slide(size, deep, 90); onPressIn?.(event); }}
      onPressOut={(event) => { if (still) size.setValue(1); else spring(size, 1).start(); onPressOut?.(event); }}
      style={[style, { transform: [{ scale: size }] }]}>{children}</Pressed>
  );
}

/** A part of a screen that comes up into its place, one after another. */
export function Rise({ at = 0, children, style }: { at?: number; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const shown = useValue(still ? 1 : 0);
  useEffect(() => {
    if (still) { shown.setValue(1); return; }
    const move = Animated.timing(shown, { toValue: 1, duration: 320, delay: Math.min(at, 6) * 45, easing: ease, useNativeDriver: native });
    move.start();
    return () => move.stop();
  }, [shown, at]);
  return <Animated.View style={[style, { opacity: shown, transform: [{ translateY: shown.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }] }]}>{children}</Animated.View>;
}

/** Grows and settles each time `on` becomes true: little for what is as wide as the screen. With `shake` it says no instead. */
export function Pop({ on, shake, wide, children, style }: { on: boolean; shake?: boolean; wide?: boolean; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const value = useValue(0);
  const [before, setBefore] = useState(on);
  useEffect(() => {
    if (on === before) return;
    setBefore(on);
    if (!on || still) return;
    value.setValue(0);
    Animated.timing(value, { toValue: 1, duration: shake ? 360 : 300, easing: Easing.linear, useNativeDriver: native }).start();
  }, [on, before, shake, value]);
  const move = shake
    ? { translateX: value.interpolate({ inputRange: [0, 0.2, 0.4, 0.6, 0.8, 1], outputRange: [0, -6, 6, -4, 3, 0] }) }
    : { scale: value.interpolate({ inputRange: [0, 0.4, 0.75, 1], outputRange: wide ? [1, 1.035, 0.99, 1] : [1, 1.3, 0.94, 1] }) };
  return <Animated.View style={[style, { transform: [move] }]}>{children}</Animated.View>;
}

/** Turns half a circle at every new count. */
export function Turn({ count, children }: { count: number; children: ReactNode }) {
  const value = useValue(0);
  useEffect(() => { slide(value, count, 320); }, [count, value]);
  return <Animated.View style={{ transform: [{ rotate: value.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] }) }] }}>{children}</Animated.View>;
}

/** The place of the chosen one of several, on its way to the next. */
export function usePlace(at: number) {
  const place = useValue(at);
  useEffect(() => { slide(place, at); }, [at, place]);
  return place;
}
/** Two drawings of one thing, as it is under the sliding shape and as it is without it, each shown as far as the shape is there. */
export function Under({ place, at, chosen, other }: { place: Animated.Value; at: number; chosen: ReactNode; other: ReactNode }) {
  const seen = (there: boolean) => place.interpolate({ inputRange: [at - 0.6, at, at + 0.6], outputRange: there ? [0, 1, 0] : [1, 0, 1], extrapolate: "clamp" });
  return (
    <>
      <Animated.View style={{ opacity: seen(false) }}>{other}</Animated.View>
      <Animated.View aria-hidden importantForAccessibility="no-hide-descendants" pointerEvents="none" style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0, alignItems: "center", justifyContent: "center", opacity: seen(true) }}>{chosen}</Animated.View>
    </>
  );
}

/** The shape behind the chosen one of several, which slides to the next. */
export function Slider({ place, of, style }: { place: Animated.Value; of: number; style?: StyleProp<ViewStyle> }) {
  const [width, setWidth] = useState(0);
  return (
    <View pointerEvents="none" onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)} style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0 }}>
      {width ? <Animated.View style={[{ position: "absolute", top: 0, bottom: 0, left: 0, width: width / of, transform: [{ translateX: Animated.multiply(place, width / of) }] }]}><View style={[{ flex: 1 }, style]} /></Animated.View> : null}
    </View>
  );
}

/** How far along, from 0 to 1. */
export function Progress({ part, color, back }: { part: number; color: string; back: string }) {
  const [width, setWidth] = useState(0);
  const value = useValue(part);
  useEffect(() => { slide(value, part, 420); }, [part, value]);
  return (
    <View onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)} style={{ height: 6, borderRadius: 3, overflow: "hidden", backgroundColor: back }}>
      <Animated.View style={{ height: 6, borderRadius: 3, backgroundColor: color, transform: [{ translateX: Animated.multiply(Animated.subtract(value, 1), width || 2000) }] }} />
    </View>
  );
}

const BARS = [0.45, 1, 0.65];
/** A sound that is playing. While it is being fetched the bars are low. */
export function Bars({ color, size = 18, low }: { color: string; size?: number; low?: boolean }) {
  const values = useState(() => BARS.map((height) => new Animated.Value(height)))[0];
  useEffect(() => {
    if (still || low) { values.forEach((value, at) => value.setValue(low ? 0.3 : BARS[at])); return; }
    const all = Animated.parallel(values.map((value, at) => Animated.loop(Animated.sequence([
      Animated.timing(value, { toValue: at === 1 ? 0.35 : 1, duration: 260 + at * 70, easing: Easing.inOut(Easing.quad), useNativeDriver: native }),
      Animated.timing(value, { toValue: BARS[at], duration: 300 + at * 50, easing: Easing.inOut(Easing.quad), useNativeDriver: native }),
    ]))));
    all.start();
    return () => all.stop();
  }, [low, values]);
  return (
    <View style={{ width: size, height: size, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 3 }}>
      {values.map((value, at) => <Animated.View key={at} style={{ width: 3, height: size * 0.85, borderRadius: 2, backgroundColor: color, transform: [{ scaleY: value }] }} />)}
    </View>
  );
}
