import { View } from "react-native";
import { easyLetters } from "@site/tools/brahui-easy.ts";
import { isArabicScript } from "@site/tools/brahui-translate.ts";
import { keepTranslation, type Kept } from "@/lib/kept";
import { Tap } from "./motion";
import { Script, StarButton, T } from "./parts";
import { useColors } from "./theme";

export function TranslationRow({ item, open }: { item: Kept; open: () => void }) {
  const colors = useColors();
  const urdu = isArabicScript(item.text);
  return (
    <View style={{ flexDirection: "row", alignItems: "center", borderRadius: 20, backgroundColor: colors.card, boxShadow: colors.rowShadow, paddingRight: 4 }}>
      <Tap accessibilityRole="button" onPress={open} style={{ flex: 1, minHeight: 76, justifyContent: "center", paddingVertical: 8, paddingLeft: 16, paddingRight: 8, borderRadius: 20, overflow: "hidden" }}>
        {urdu ? <Script size={15} color={colors.soft} numberOfLines={1} style={{ textAlign: "left" }}>{item.text}</Script> : <T size={15} color={colors.soft} numberOfLines={1}>{item.text}</T>}
        <T weight="semi" size={17} numberOfLines={2}>{item.from === "brh" ? item.latin : easyLetters(item.latin)}</T>
      </Tap>
      <StarButton on={item.star} what="this translation" onPress={() => keepTranslation(item, true)} />
    </View>
  );
}
