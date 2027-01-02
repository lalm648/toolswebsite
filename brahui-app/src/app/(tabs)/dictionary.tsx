import { memo, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Keyboard, ScrollView, TextInput, View, type ScrollViewInstance } from "react-native";
import { FlashList, type FlashListRef } from "@shopify/flash-list";
import { letterName, letterOf, type DictionaryRow } from "@site/data/brahui-address.ts";
import { isArabicScript } from "@site/tools/brahui-translate.ts";
import { fetchAhead } from "@/lib/sound";
import { lookup, words } from "@/lib/words";
import { Icon } from "@/ui/Icon";
import { Empty, IconButton, T, Top } from "@/ui/parts";
import { Tap } from "@/ui/motion";
import { WordRow } from "@/ui/Rows";
import { font, FOOT, space, useColors, WIDE } from "@/ui/theme";

type Item = DictionaryRow | { letter: string; count: number };
const isLetter = (item: Item): item is { letter: string; count: number } => !Array.isArray(item);

/** Every word, with a heading where a letter begins, and the place of each heading. */
let made: { items: Item[]; places: Map<string, number> } | undefined;
function shelf() {
  if (made) return made;
  const groups = new Map<string, DictionaryRow[]>();
  for (const row of words().rows) { const letter = letterOf(row[0]); const list = groups.get(letter); if (list) list.push(row); else groups.set(letter, [row]); }
  const items: Item[] = [];
  const places = new Map<string, number>();
  const name = (letter: string) => letterName(letter).toLowerCase();
  for (const [letter, rows] of [...groups].sort(([a], [b]) => (name(a) < name(b) ? -1 : 1))) {
    places.set(letter, items.length);
    items.push({ letter, count: rows.length });
    for (const row of rows) items.push(row);
  }
  return (made = { items, places });
}

export default function Dictionary() {
  const colors = useColors();
  const [typed, setTyped] = useState("");
  const asked = useDeferredValue(typed.trim());
  const [all] = useState(shelf);
  const [letter, setLetter] = useState("a");
  const list = useRef<FlashListRef<Item>>(null);
  const found = useMemo(() => (asked ? lookup()(asked, 60) : null), [asked]);
  // The search gets ready once the words are on the screen.
  useEffect(() => { const later = setTimeout(lookup, 400); return () => clearTimeout(later); }, []);
  useEffect(() => { list.current?.scrollToOffset({ offset: 0, animated: false }); }, [asked]);

  // The sounds of the words on the screen are fetched when it stands still, so that they play at once.
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(wait.current), []);
  const [seen] = useState(() => ({ viewableItems }: { viewableItems: Array<{ item: Item }> }) => {
    const rows = viewableItems.map(({ item }) => item);
    const top = rows[0];
    if (top) setLetter(isLetter(top) ? top.letter : letterOf(top[0]));
    clearTimeout(wait.current);
    wait.current = setTimeout(() => fetchAhead(rows.flatMap((item) => (isLetter(item) ? [] : [item[6]]))), 700);
  });

  return (
    <View style={{ flex: 1, backgroundColor: colors.page }}>
      <Top title="Dictionary" right={<T size={14} color={colors.softOnBrand} style={{ paddingRight: 12 }}>{`${words().rows.length.toLocaleString("en")} words`}</T>}>
        <View style={{ marginHorizontal: space, marginBottom: 8, flexDirection: "row", alignItems: "center", backgroundColor: colors.card, borderRadius: 16, paddingLeft: 14, minHeight: 52, boxShadow: "0px 4px 14px #0000001F" }}>
          <Icon name="search" color={colors.soft} />
          <TextInput value={typed} onChangeText={setTyped} accessibilityLabel="Search the dictionary" placeholder="English, اردو or Brahui" placeholderTextColor={colors.soft} autoCapitalize="none" autoCorrect={false} returnKeyType="search" selectionColor={colors.accent} maxFontSizeMultiplier={1.3}
            style={{ flex: 1, minHeight: 52, paddingHorizontal: 10, fontSize: 17, color: colors.ink, fontFamily: isArabicScript(typed) ? font.script : font.text }} />
          {typed ? <IconButton name="close" label="Clear the search" onPress={() => setTyped("")} /> : null}
        </View>
        {found ? null : <Letters now={letter} go={(to) => { setLetter(to); list.current?.scrollToIndex({ index: all.places.get(to)!, viewOffset: -FOOT, animated: false }); }} letters={[...all.places.keys()]} />}
      </Top>
      <FlashList<Item>
        ref={list} style={{ marginTop: -FOOT }} data={found ?? all.items} keyboardShouldPersistTaps="handled" onScrollBeginDrag={Keyboard.dismiss}
        keyExtractor={(item) => (isLetter(item) ? `letter-${item.letter}` : item[7])} getItemType={(item) => (isLetter(item) ? "letter" : "word")}
        renderItem={({ item }) => <View style={{ width: "100%", maxWidth: WIDE, alignSelf: "center", paddingHorizontal: space, paddingBottom: 8 }}>{isLetter(item) ? <Letter item={item} /> : <WordRow row={item} />}</View>}
        onViewableItemsChanged={seen} viewabilityConfig={{ itemVisiblePercentThreshold: 40, minimumViewTime: 80 }}
        ListEmptyComponent={<View style={{ paddingHorizontal: space, width: "100%", maxWidth: WIDE, alignSelf: "center" }}><Empty icon="search" title={`No word found for “${asked}”`}>Try a shorter form, or its meaning in English or Urdu.</Empty></View>}
        // Otherwise the list holds on to the word that was on top, and a new search opens somewhere in its middle.
        maintainVisibleContentPosition={{ disabled: true }}
        contentContainerStyle={{ paddingTop: FOOT + (found ? space : 0), paddingBottom: 24 }}
      />
    </View>
  );
}

const Letter = memo(function Letter({ item }: { item: { letter: string; count: number } }) {
  const colors = useColors();
  return (
    <View style={{ flexDirection: "row", alignItems: "baseline", gap: 10, paddingHorizontal: 4, paddingTop: 14 }}>
      <T accessibilityRole="header" weight="bold" size={28} color={colors.accent}>{letterName(item.letter)}</T>
      <T size={14} color={colors.soft}>{`${item.count} words`}</T>
    </View>
  );
});

function Letters({ now, go, letters }: { now: string; go: (letter: string) => void; letters: string[] }) {
  const colors = useColors();
  const strip = useRef<ScrollViewInstance>(null);
  const at = letters.indexOf(now);
  useEffect(() => { strip.current?.scrollTo({ x: Math.max(0, at * 48 - 140), animated: true }); }, [at]);
  return (
    <View>
      <ScrollView ref={strip} horizontal keyboardShouldPersistTaps="handled" showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 8 }}>
        {letters.map((letter) => (
          <Tap deep={0.86} noRipple key={letter} accessibilityRole="button" accessibilityLabel={`Words with ${letterName(letter)}`} accessibilityState={{ selected: letter === now }} onPress={() => go(letter)} style={{ width: 48, height: 48, alignItems: "center", justifyContent: "center" }}>
            <View style={{ minWidth: 38, height: 38, borderRadius: 12, alignItems: "center", justifyContent: "center", backgroundColor: letter === now ? "#FFFFFF" : "transparent" }}>
              <T maxFontSizeMultiplier={1.2} weight="semi" size={17} color={letter === now ? colors.brandInk : colors.onBrand}>{letterName(letter)}</T>
            </View>
          </Tap>
        ))}
      </ScrollView>
    </View>
  );
}
