import { useState } from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { ask } from "@/lib/asked";
import { useMine } from "@/lib/kept";
import { rowAt } from "@/lib/words";
import { Fill } from "@/ui/Fill";
import { Icon } from "@/ui/Icon";
import { Rise, Tap } from "@/ui/motion";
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
        <View style={{ flexDirection: "row", paddingHorizontal: space, paddingBottom: 8 }}>
          <Segments onBrand name="What is saved" now={what} choose={setWhat} items={[{ id: "words", text: `Words ${rows.length || ""}`.trim() }, { id: "translations", text: `Translations ${kept.length || ""}`.trim() }]} />
        </View>
      </Top>
      <Page inTabs>
        <Tap accessibilityRole="button" onPress={() => router.push("/practice")} style={{ borderRadius: 20, overflow: "hidden", backgroundColor: colors.brand, boxShadow: colors.brandShadow, flexDirection: "row", alignItems: "center", gap: 14, padding: space }}>
          <Fill />
          <View style={{ width: 48, height: 48, borderRadius: 16, alignItems: "center", justifyContent: "center", backgroundColor: "#FFFFFF26" }}><Icon name="practice" size={28} color={colors.onBrand} /></View>
          <View style={{ flex: 1 }}>
            <T weight="bold" size={18} color={colors.onBrand}>Practise 10 words</T>
            <T size={15} color={colors.softOnBrand}>{rows.length >= 4 ? "Your saved words come first" : "Listen, then choose the meaning"}{mine.best ? `. Best: ${mine.best} of 10` : ""}</T>
          </View>
          <View><Icon name="next" color={colors.onBrand} /></View>
        </Tap>
        <Rise key={what}>{what === "words"
          ? rows.length ? <List>{rows.map((row, at) => <WordRow key={row[7]} row={row} />)}</List> : <Empty icon="star" title="No saved words yet">Press the star on a word to keep it here.</Empty>
          : kept.length ? <List>{kept.map((item, at) => <TranslationRow key={item.from + item.text} item={item} open={() => { ask({ text: item.text, from: item.from }); router.navigate("/"); }} />)}</List> : <Empty icon="star" title="No saved translations yet">Press the star on a translation to keep it here.</Empty>}</Rise>
      </Page>
    </View>
  );
}
