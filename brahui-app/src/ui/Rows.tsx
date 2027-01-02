import { memo, type ReactNode } from "react";
import { View } from "react-native";
import { router } from "expo-router";
import type { DictionaryRow } from "@site/data/brahui-address.ts";
import type { AppPhrase } from "@site/data/brahui-app-data.ts";
import { easyLetters } from "@site/tools/brahui-easy.ts";
import { usePlaying, type Sound } from "@/lib/sound";
import { Icon, type IconName } from "./Icon";
import { Tap } from "./motion";
import { Listen, Script, T } from "./parts";
import { space, useColors } from "./theme";

export const openWord = (at: string) => router.push({ pathname: "/word", params: { at } });

/**
  Brahui in every list of the app: the sound, the word and its meaning, and beside them the script and the Urdu.
  Short ones, as in the dictionary, are kept to a line each.
*/
export function Line({ id, sound, easy, script, kind, meaning, urdu, note, short, label, onPress, right }: {
  id: string; sound: Sound | null; easy: string; script: string; kind?: string; meaning: string; urdu?: string; note?: string; short?: boolean; label?: string; onPress?: () => void; right?: ReactNode;
}) {
  const colors = useColors();
  const playing = usePlaying() === id;
  return (
    <View style={{ flexDirection: "row", alignItems: "center", paddingLeft: 8, paddingRight: right ? 12 : 0, borderRadius: 20, backgroundColor: playing ? colors.soundTint : colors.card, boxShadow: colors.rowShadow }}>
      <Listen id={id} sound={sound} word={easy} />
      <Tap disabled={!onPress} accessibilityRole={onPress ? "button" : undefined} accessibilityLabel={label} onPress={onPress} style={{ flex: 1, flexDirection: "row", alignItems: "center", gap: 12, minHeight: 76, paddingVertical: 8, paddingLeft: 6, paddingRight: right ? 12 : 16, borderRadius: 20, overflow: "hidden" }}>
        <View style={{ flex: 1 }}>
          <T weight="semi" size={17} numberOfLines={short ? 2 : undefined}>{easy}{kind ? <T size={13} color={colors.soft}>{`  ${kind}`}</T> : null}</T>
          <T size={15} color={colors.soft} numberOfLines={short ? 2 : undefined}>{meaning}</T>
          {note ? <T size={13} color={colors.soft}>{note}</T> : null}
        </View>
        <View style={{ maxWidth: short ? "42%" : "50%" }}>
          <Script size={19} numberOfLines={short ? 1 : undefined}>{script}</Script>
          {urdu ? <Script size={14} color={colors.soft} numberOfLines={short ? 1 : undefined}>{urdu}</Script> : null}
        </View>
      </Tap>
      {right}
    </View>
  );
}

/** A word of the dictionary. */
export const WordRow = memo(function WordRow({ row }: { row: DictionaryRow }) {
  const [latin, script, kind, meaning, urdu, , audio, at] = row;
  const easy = easyLetters(latin);
  return <Line short id={`row-${at}`} sound={audio ? { clip: audio } : null} easy={easy} script={script} kind={kind} meaning={meaning} urdu={urdu} label={`${easy}, ${meaning}`} onPress={() => openWord(at)} />;
});

/** A phrase, a number or a first word. */
export const PhraseRow = memo(function PhraseRow({ id, phrase, onPress }: { id: string; phrase: AppPhrase; onPress?: () => void }) {
  const [latin, script, english, urdu, audio] = phrase;
  return <Line id={id} sound={audio ? { clip: audio } : null} easy={easyLetters(latin)} script={script} meaning={english} urdu={urdu} onPress={onPress} />;
});

/** A line that opens a page on the web. */
export function LinkRow({ title, onPress }: { title: string; onPress: () => void }) {
  const colors = useColors();
  return (
    <Tap accessibilityRole="link" onPress={onPress} style={{ minHeight: 56, flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, overflow: "hidden", backgroundColor: colors.card, boxShadow: colors.rowShadow }}>
      <T weight="semi" style={{ flex: 1 }}>{title}</T><Icon name="out" size={20} color={colors.accent} />
    </Tap>
  );
}
/** A list of phrases, two beside each other. */
export function Tile({ icon, title, about, onPress }: { icon: IconName; title: string; about: string; onPress: () => void }) {
  const colors = useColors();
  return (
    <Tap accessibilityRole="button" accessibilityLabel={`${title}, ${about}`} onPress={onPress} style={{ flex: 1, minHeight: 132, padding: space, gap: 2, borderRadius: 20, overflow: "hidden", backgroundColor: colors.card, boxShadow: colors.shadow }}>
      <View style={{ width: 44, height: 44, borderRadius: 14, marginBottom: 10, alignItems: "center", justifyContent: "center", backgroundColor: colors.tint }}><Icon name={icon} size={24} color={colors.accent} /></View>
      <T weight="semi">{title}</T>
      <T size={14} color={colors.soft}>{about}</T>
    </Tap>
  );
}
