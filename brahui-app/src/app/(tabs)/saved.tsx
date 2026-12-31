import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { ask } from "@/lib/asked";
import { useMine } from "@/lib/kept";
import { rowAt } from "@/lib/words";
import { Icon } from "@/ui/Icon";
import { Card, Chip, T, Top } from "@/ui/parts";
import { WordRow } from "@/ui/Rows";
import { TranslationRow } from "@/ui/TranslationRow";
import { useColors, WIDE } from "@/ui/theme";

export default function Saved() {
  const colors = useColors();
  const mine = useMine();
  const [what, setWhat] = useState<"words" | "translations">("words");
  const rows = mine.words.map(rowAt).filter((row) => row !== undefined);
  const kept = mine.translations.filter((item) => item.star);
  const none = (text: string) => <Card style={{ alignItems: "center", gap: 10, paddingVertical: 32 }}><Icon name="star" size={36} color={colors.star} /><T style={{ textAlign: "center", maxWidth: 280 }}>{text}</T></Card>;
  return (
    <View style={{ flex: 1, backgroundColor: colors.page }}>
      <Top title="Saved" />
      <ScrollView contentContainerStyle={{ padding: 12, paddingBottom: 32, gap: 12, width: "100%", maxWidth: WIDE, alignSelf: "center" }}>
        <Pressable accessibilityRole="button" onPress={() => router.push("/practice")} android_ripple={{ color: colors.ripple }} style={{ borderRadius: 20, overflow: "hidden", backgroundColor: colors.tint, flexDirection: "row", alignItems: "center", gap: 14, padding: 18 }}>
          <Icon name="practice" size={32} color={colors.accent} />
          <View style={{ flex: 1 }}>
            <T weight="bold" size={18}>Practise 10 words</T>
            <T size={15} color={colors.soft}>{rows.length >= 4 ? "Your saved words come first" : "Listen, then choose the meaning"}{mine.best ? `. Best: ${mine.best} of 10` : ""}</T>
          </View>
          <Icon name="next" color={colors.accent} />
        </Pressable>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <Chip on={what === "words"} onPress={() => setWhat("words")}>{`Words ${rows.length || ""}`.trim()}</Chip>
          <Chip on={what === "translations"} onPress={() => setWhat("translations")}>{`Translations ${kept.length || ""}`.trim()}</Chip>
        </View>
        {what === "words"
          ? rows.length ? <View style={{ borderRadius: 20, overflow: "hidden" }}>{rows.map((row, at) => <WordRow key={row[7]} row={row} last={at === rows.length - 1} />)}</View> : none("Press the star on a word to keep it here.")
          : kept.length ? <Card style={{ padding: 0, overflow: "hidden" }}>{kept.map((item, at) => <TranslationRow key={item.from + item.text} item={item} last={at === kept.length - 1} open={() => { ask({ text: item.text, from: item.from }); router.navigate("/"); }} />)}</Card> : none("Press the star on a translation to keep it here.")}
      </ScrollView>
    </View>
  );
}
