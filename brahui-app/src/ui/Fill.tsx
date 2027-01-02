/* The turquoise behind the top of a screen, with the stepped diamonds of Brahui needlework just visible in it. */
import { useId } from "react";
import { View } from "react-native";
import Svg, { Defs, LinearGradient, Path, Pattern, Rect, Stop } from "react-native-svg";
import { useColors } from "./theme";

const DIAMOND = "M28 8h8v8h8v8h8v8h-8v8h-8v8h-8v-8h-8v-8h-8v-8h8v-8h8zM28 24v8h8v-8z";
/** `down` runs straight down, so that it joins a plain top above it. */
export function Fill({ down }: { down?: boolean }) {
  const colors = useColors();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <View aria-hidden pointerEvents="none" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id={`g${id}`} x1="0" y1="0" x2={down ? "0" : "0.5"} y2="1"><Stop offset="0" stopColor={colors.brandTop} /><Stop offset="1" stopColor={colors.brandEnd} /></LinearGradient>
          <Pattern id={`p${id}`} width={64} height={56} patternUnits="userSpaceOnUse"><Path d={DIAMOND} fill="#FFFFFF" fillOpacity={0.06} fillRule="evenodd" /></Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#g${id})`} />
        <Rect width="100%" height="100%" fill={`url(#p${id})`} />
      </Svg>
    </View>
  );
}
