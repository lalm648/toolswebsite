import { Pressable, View } from "react-native";
import { easyLetters } from "@site/tools/brahui-easy.ts";
import { isArabicScript } from "@site/tools/brahui-translate.ts";
import { keepTranslation, type Kept } from "@/lib/kept";
import { Script, StarButton, T } from "./parts";
import { useColors } from "./theme";

export function TranslationRow({ item, open, last }: { item: Kept; open: () => void; last: boolean }) {
  const colors = useColors();
  const urdu = isArabicScript(item.text);
  return (
    <View style={{ flexDirection: "row", alignItems: "center", borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.line, paddingRight: 4 }}>
      <Pressable accessibilityRole="button" onPress={open} android_ripple={{ color: colors.ripple }} style={{ flex: 1, minHeight: 68, justifyContent: "center", paddingVertical: 10, paddingLeft: 18, paddingRight: 8 }}>
        {urdu ? <Script size={15} color={colors.soft} numberOfLines={1} style={{ textAlign: "left" }}>{item.text}</Script> : <T size={15} color={colors.soft} numberOfLines={1}>{item.text}</T>}
        <T weight="semi" size={17} numberOfLines={2}>{item.from === "brh" ? item.latin : easyLetters(item.latin)}</T>
      </Pressable>
      <StarButton on={item.star} what="this translation" onPress={() => keepTranslation(item, true)} />
    </View>
  );
}
