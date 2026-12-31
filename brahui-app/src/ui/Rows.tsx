import { memo } from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import type { DictionaryRow } from "@site/data/brahui-address.ts";
import type { AppPhrase } from "@site/data/brahui-app-data.ts";
import { easyLetters } from "@site/tools/brahui-easy.ts";
import { usePlaying } from "@/lib/sound";
import { Listen, Script, T } from "./parts";
import { useColors } from "./theme";

export const openWord = (at: string) => router.push({ pathname: "/word", params: { at } });

/** A line of the dictionary. */
export const WordRow = memo(function WordRow({ row, last }: { row: DictionaryRow; last?: boolean }) {
  const colors = useColors();
  const [latin, script, kind, meaning, urdu, , audio, at] = row;
  const easy = easyLetters(latin);
  return (
    <View style={{ flexDirection: "row", alignItems: "center", paddingLeft: 6, backgroundColor: colors.card, borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.line }}>
      <Listen id={`row-${at}`} sound={audio ? { clip: audio } : null} word={easy} />
      <Pressable accessibilityRole="button" accessibilityLabel={`${easy}, ${meaning}`} onPress={() => openWord(at)} android_ripple={{ color: colors.ripple }} style={{ flex: 1, flexDirection: "row", alignItems: "center", gap: 12, minHeight: 76, paddingVertical: 8, paddingLeft: 6, paddingRight: 16 }}>
        <View style={{ flex: 1 }}>
          <T weight="semi" size={17} numberOfLines={1}>{easy}{kind ? <T size={13} color={colors.soft}>{`  ${kind}`}</T> : null}</T>
          <T size={15} color={colors.soft} numberOfLines={2}>{meaning}</T>
        </View>
        <View style={{ maxWidth: "42%" }}>
          <Script size={19} numberOfLines={1}>{script}</Script>
          {urdu ? <Script size={14} color={colors.soft} numberOfLines={1}>{urdu}</Script> : null}
        </View>
      </Pressable>
    </View>
  );
});

/** A phrase, a number or a first word. */
export const PhraseRow = memo(function PhraseRow({ id, phrase, last, onPress }: { id: string; phrase: AppPhrase; last?: boolean; onPress?: () => void }) {
  const colors = useColors();
  const playing = usePlaying() === id;
  const [latin, script, english, urdu, audio] = phrase;
  const easy = easyLetters(latin);
  return (
    <View style={{ flexDirection: "row", alignItems: "center", paddingLeft: 6, backgroundColor: playing ? colors.tint : undefined, borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.line }}>
      <Listen id={id} sound={audio ? { clip: audio } : null} word={easy} />
      <Pressable disabled={!onPress} accessibilityRole={onPress ? "button" : undefined} onPress={onPress} android_ripple={{ color: colors.ripple }} style={{ flex: 1, minHeight: 80, justifyContent: "center", paddingVertical: 10, paddingLeft: 6, paddingRight: 16 }}>
        <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
          <T weight="semi" size={17} style={{ flex: 1 }}>{easy}</T>
          <Script size={19} style={{ maxWidth: "52%" }}>{script}</Script>
        </View>
        <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
          <T size={15} color={colors.soft} style={{ flex: 1 }}>{english}</T>
          {urdu ? <Script size={14} color={colors.soft} style={{ maxWidth: "52%" }}>{urdu}</Script> : null}
        </View>
      </Pressable>
    </View>
  );
});
