import { memo, type ReactNode } from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import type { DictionaryRow } from "@site/data/brahui-address.ts";
import type { AppPhrase } from "@site/data/brahui-app-data.ts";
import { easyLetters } from "@site/tools/brahui-easy.ts";
import { usePlaying, type Sound } from "@/lib/sound";
import { Icon, type IconName } from "./Icon";
import { Listen, Script, T } from "./parts";
import { useColors } from "./theme";

export const openWord = (at: string) => router.push({ pathname: "/word", params: { at } });

/**
  Brahui in every list of the app: the sound, the word and its meaning, and beside them the script and the Urdu.
  Short ones, as in the dictionary, are kept to a line each.
*/
export function Line({ id, sound, easy, script, kind, meaning, urdu, note, last, short, label, onPress, right }: {
  id: string; sound: Sound | null; easy: string; script: string; kind?: string; meaning: string; urdu?: string; note?: string; last?: boolean; short?: boolean; label?: string; onPress?: () => void; right?: ReactNode;
}) {
  const colors = useColors();
  const playing = usePlaying() === id;
  return (
    <View style={{ flexDirection: "row", alignItems: "center", paddingLeft: 8, paddingRight: right ? 12 : 0, backgroundColor: playing ? colors.tint : colors.card, borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.line }}>
      <Listen id={id} sound={sound} word={easy} />
      <Pressable disabled={!onPress} accessibilityRole={onPress ? "button" : undefined} accessibilityLabel={label} onPress={onPress} android_ripple={{ color: colors.ripple }} style={{ flex: 1, flexDirection: "row", alignItems: "center", gap: 12, minHeight: 76, paddingVertical: 8, paddingLeft: 6, paddingRight: right ? 12 : 16 }}>
        <View style={{ flex: 1 }}>
          <T weight="semi" size={17} numberOfLines={short ? 2 : undefined}>{easy}{kind ? <T size={13} color={colors.soft}>{`  ${kind}`}</T> : null}</T>
          <T size={15} color={colors.soft} numberOfLines={short ? 2 : undefined}>{meaning}</T>
          {note ? <T size={13} color={colors.soft}>{note}</T> : null}
        </View>
        <View style={{ maxWidth: short ? "42%" : "50%" }}>
          <Script size={19} numberOfLines={short ? 1 : undefined}>{script}</Script>
          {urdu ? <Script size={14} color={colors.soft} numberOfLines={short ? 1 : undefined}>{urdu}</Script> : null}
        </View>
      </Pressable>
      {right}
    </View>
  );
}

/** A word of the dictionary. */
export const WordRow = memo(function WordRow({ row, last }: { row: DictionaryRow; last?: boolean }) {
  const [latin, script, kind, meaning, urdu, , audio, at] = row;
  const easy = easyLetters(latin);
  return <Line short id={`row-${at}`} sound={audio ? { clip: audio } : null} easy={easy} script={script} kind={kind} meaning={meaning} urdu={urdu} last={last} label={`${easy}, ${meaning}`} onPress={() => openWord(at)} />;
});

/** A phrase, a number or a first word. */
export const PhraseRow = memo(function PhraseRow({ id, phrase, last, onPress }: { id: string; phrase: AppPhrase; last?: boolean; onPress?: () => void }) {
  const [latin, script, english, urdu, audio] = phrase;
  return <Line id={id} sound={audio ? { clip: audio } : null} easy={easyLetters(latin)} script={script} meaning={english} urdu={urdu} last={last} onPress={onPress} />;
});

/** A line that opens something else: a list of phrases, or a page on the web. */
export function OpenRow({ icon, title, about, last, out, onPress }: { icon?: IconName; title: string; about?: string; last?: boolean; out?: boolean; onPress: () => void }) {
  const colors = useColors();
  return (
    <Pressable accessibilityRole={out ? "link" : "button"} onPress={onPress} android_ripple={{ color: colors.ripple }} style={{ minHeight: about ? 76 : 56, flexDirection: "row", alignItems: "center", paddingLeft: icon ? 13 : 16, paddingRight: 16, paddingVertical: 8, gap: icon ? 11 : 12, borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.line }}>
      {icon ? <View style={{ width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center", backgroundColor: colors.tint }}><Icon name={icon} size={21} color={colors.accent} /></View> : null}
      <View style={{ flex: 1 }}><T weight="semi" size={17}>{title}</T>{about ? <T size={15} color={colors.soft} numberOfLines={1}>{about}</T> : null}</View>
      <Icon name={out ? "out" : "next"} size={20} color={colors.soft} />
    </Pressable>
  );
}
