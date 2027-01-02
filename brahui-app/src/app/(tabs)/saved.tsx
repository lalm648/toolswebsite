import { useState } from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { ask } from "@/lib/asked";
import { useMine } from "@/lib/kept";
import { rowAt } from "@/lib/words";
import { Icon } from "@/ui/Icon";
import { Empty, List, Page, Segments, T, Top } from "@/ui/parts";
import { WordRow } from "@/ui/Rows";
import { TranslationRow } from "@/ui/TranslationRow";
import { space, useColors } from "@/ui/theme";

export default function Saved() {
  const colors = useColors();
  const mine = useMine();
  const [what, setWhat] = useState<"words" | "translations">("words");
  const rows = mine.words.map(rowAt).filter((row) => row !== undefined);
  const kept = mine.translations.filter((item) => item.star);
  return (
    <View style={{ flex: 1, backgroundColor: colors.page }}>
      <Top title="Saved">
        <View style={{ flexDirection: "row", paddingHorizontal: space, paddingBottom: 12 }}>
          <Segments onBrand name="What is saved" now={what} choose={setWhat} items={[{ id: "words", text: `Words ${rows.length || ""}`.trim() }, { id: "translations", text: `Translations ${kept.length || ""}`.trim() }]} />
        </View>
      </Top>
      <Page inTabs>
        <Pressable accessibilityRole="button" onPress={() => router.push("/practice")} android_ripple={{ color: colors.ripple }} style={{ borderRadius: 20, overflow: "hidden", backgroundColor: colors.tint, flexDirection: "row", alignItems: "center", gap: 14, padding: space }}>
          <Icon name="practice" size={32} color={colors.accent} />
          <View style={{ flex: 1 }}>
            <T weight="bold" size={18}>Practise 10 words</T>
            <T size={15} color={colors.soft}>{rows.length >= 4 ? "Your saved words come first" : "Listen, then choose the meaning"}{mine.best ? `. Best: ${mine.best} of 10` : ""}</T>
          </View>
          <Icon name="next" color={colors.accent} />
        </Pressable>
        {what === "words"
          ? rows.length ? <List>{rows.map((row, at) => <WordRow key={row[7]} row={row} last={at === rows.length - 1} />)}</List> : <Empty icon="star" title="No saved words yet">Press the star on a word to keep it here.</Empty>
          : kept.length ? <List>{kept.map((item, at) => <TranslationRow key={item.from + item.text} item={item} last={at === kept.length - 1} open={() => { ask({ text: item.text, from: item.from }); router.navigate("/"); }} />)}</List> : <Empty icon="star" title="No saved translations yet">Press the star on a translation to keep it here.</Empty>}
      </Page>
    </View>
  );
}
