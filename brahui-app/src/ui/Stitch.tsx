/* A band of stepped diamonds, as on the front of a Brahui dress. */
import { useId } from "react";
import { View } from "react-native";
import Svg, { Defs, Path, Pattern, Rect } from "react-native-svg";
import { useColors } from "./theme";

const DIAMOND = "M12 1h2v2h2v2h2v2h2v2h-2v2h-2v2h-2v2h-2v-2h-2v-2H8V9H6V7h2V5h2V3h2z";
export function Stitch() {
  const color = useColors();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <View aria-hidden style={{ height: 16, overflow: "hidden" }}>
      <Svg width="100%" height={16}>
        <Defs>
          <Pattern id={id} width={26} height={16} patternUnits="userSpaceOnUse">
            <Path d={DIAMOND} fill="#FFFFFF" fillOpacity={0.2} />
            <Rect x={11} y={6} width={4} height={4} fill={color.stitch} />
            <Rect x={0} y={7} width={2} height={2} fill={color.stitch} />
            <Rect x={24} y={7} width={2} height={2} fill={color.stitch} />
          </Pattern>
        </Defs>
        <Rect width="100%" height={16} fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}
