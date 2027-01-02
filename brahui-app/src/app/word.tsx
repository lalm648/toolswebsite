import { useEffect, useState } from "react";
import { ScrollView, Share, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import type { Written } from "@site/data/brahui-word-pages.ts";
import { DICTIONARY_HOME, rowAddress } from "@site/data/brahui-address.ts";
import { easyLetters, sayLetters } from "@site/tools/brahui-easy.ts";
import { ask } from "@/lib/asked";
import { toggleWord, useMine } from "@/lib/kept";
import { fetchAhead, useSoundState } from "@/lib/sound";
import { more, rowAt, SITE, words } from "@/lib/words";
import { Button, Card, CopyButton, Empty, IconButton, Leave, List, Listen, NO_SOUND, Page, Script, Section, StarButton, T, Top } from "@/ui/parts";
import { PhraseRow, WordRow } from "@/ui/Rows";
import { Stitch } from "@/ui/Stitch";
import { space, useColors, WIDE } from "@/ui/theme";

export default function Word() {
  const { at = "" } = useLocalSearchParams<{ at: string }>();
  const colors = useColors();
  const { bottom } = useSafeAreaInsets();
  const saved = useMine().words.includes(at);
  const heard = useSoundState("word");
  const row = rowAt(at);
  const back = <Leave to="/dictionary" />;
  // Once the word itself has gone up out of sight, the top says it.
  const [past, setPast] = useState(false);
  const audio = row?.[6];
  useEffect(() => { if (audio) fetchAhead([audio]); }, [audio]);
  if (!row) return <View style={{ flex: 1, backgroundColor: colors.page }}><Top title="Word" left={back} /><Page><Empty icon="book" title="This word is not in the dictionary any more" /></Page></View>;

  const [latin, script, kind, meaning, urdu] = row;
  const { pages, sentences } = more();
  const page = pages[at] ?? {};
  const easy = easyLetters(latin);
  const said = sayLetters(latin);
  const senses = meaning.split(", ");
  const rows = words().rows;
  const place = rows.indexOf(row);
  // Words with the same first meaning, then the ones beside it, as on a printed page.
  const same = rows.filter((other) => other !== row && other[3].split(", ")[0] === senses[0]).slice(0, 4);
  const beside = rows.slice(Math.max(0, place - 2), place + 3).filter((other) => other !== row && !same.includes(other));
  const columns = ([["past", "Past"], ["present", "General, will"], ["now", "Now"]] as const).filter(([key]) => page.forms?.some((form) => form[key]));
  const share = () => Share.share({ message: `${easy} (${script}) means “${meaning}” in Brahui.${urdu ? `\n${urdu}` : ""}\n\n${SITE}${at.startsWith("#") ? DICTIONARY_HOME : rowAddress(row)}` }).catch(() => {});
  const wide = { width: "100%", maxWidth: WIDE, alignSelf: "center" } as const;

  return (
    <View style={{ flex: 1, backgroundColor: colors.page }}>
      <Top plain title={past ? easy : undefined} left={back} right={<View style={{ flexDirection: "row" }}>
        <CopyButton text={`${script} ${easy}`} color={colors.onBrand} />
        <StarButton on={saved} what={easy} color={colors.onBrand} onPress={() => toggleWord(at)} />
        <IconButton name="share" label={`Share ${easy}`} color={colors.onBrand} onPress={share} />
      </View>} />
      <View style={{ flex: 1 }}>
      <ScrollView scrollEventThrottle={32} onScroll={({ nativeEvent }) => setPast(nativeEvent.contentOffset.y > 120)} contentContainerStyle={{ paddingBottom: 32 + bottom }}>
        <View style={{ backgroundColor: colors.brand }}>
        <View style={{ ...wide, paddingHorizontal: 20, paddingBottom: 18 }}>
          <Script bold size={easy.length > 14 ? 34 : 44} color={colors.onBrand} style={{ textAlign: "left" }}>{script}</Script>
          <T accessibilityRole="header" weight="bold" size={easy.length > 16 ? 26 : 34} color={colors.onBrand}>{easy}</T>
          {said !== easy ? <T color={colors.softOnBrand}>{`Say it: ${said}`}</T> : null}
          {audio ? <View style={{ flexDirection: "row", gap: 10, marginTop: 14 }}>
            <Listen id="word" sound={{ clip: audio }} word={easy} big="Listen" onBrand />
            <Listen id="word-slow" sound={{ clip: audio }} word={easy} big="Slow" rate={0.7} onBrand />
          </View> : null}
        </View>
        <Stitch />
        </View>
        <View style={{ ...wide, padding: space, gap: 12 }}>
        {heard === "failed" ? <T>{NO_SOUND}</T> : null}
        <Card style={{ gap: 6 }}>
          {kind ? <T size={14} color={colors.soft}>{kind[0].toUpperCase() + kind.slice(1)}</T> : null}
          <T weight="semi" size={20}>{meaning}</T>
          {urdu ? <Script size={20}>{urdu}</Script> : null}
        </Card>

        {page.phrases?.length ? <Section title="In everyday speech"><List>{page.phrases.map((phrase, index) => <PhraseRow key={phrase[0]} id={`say-${index}`} phrase={phrase} last={index === page.phrases!.length - 1} />)}</List></Section> : null}

        {page.sentences?.length ? (
          <Section title={`Sentences with ${easy}`}>
            <List>
              {page.sentences.map((index, order) => {
                const [brahui, written, english, , clip] = sentences[index];
                return (
                  <View key={index} style={{ flexDirection: "row", paddingLeft: 8, paddingRight: 16, paddingVertical: 12, borderBottomWidth: order === page.sentences!.length - 1 ? 0 : 1, borderBottomColor: colors.line }}>
                    <Listen id={`sentence-${index}`} sound={clip ? { clip } : null} word="the sentence" />
                    <View style={{ flex: 1, paddingLeft: 6, gap: 2 }}>
                      <T selectable weight="semi" size={17}>{easyLetters(brahui)}</T>
                      <Script selectable size={18}>{written}</Script>
                      <T size={15} color={colors.soft}>{english}</T>
                    </View>
                  </View>
                );
              })}
            </List>
          </Section>
        ) : null}

        {page.forms?.length ? (
          <Section title={`Forms of ${easy}`}>
            <Card>
              {page.command ? <T size={15} color={colors.soft} style={{ marginBottom: 8 }}>To tell one person to do it: <T weight="semi" size={15}>{easyLetters(page.command[0])}</T></T> : null}
              <View style={{ flexDirection: "row", paddingBottom: 6 }}><View style={{ flex: 0.8 }} />{columns.map(([key, label]) => <T key={key} size={13} color={colors.soft} style={{ flex: 1 }}>{label}</T>)}</View>
              {page.forms.map((form) => (
                <View key={form.who} style={{ flexDirection: "row", borderTopWidth: 1, borderTopColor: colors.line, paddingVertical: 8, gap: 6 }}>
                  <T size={14} color={colors.soft} style={{ flex: 0.8 }}>{form.who}</T>
                  {columns.map(([key]) => <Form key={key} form={form[key]} />)}
                </View>
              ))}
            </Card>
          </Section>
        ) : null}

        <Button wide quiet icon="translate" onPress={() => { ask({ text: senses[0], from: "en" }); router.dismissTo("/"); }}>Use it in a sentence</Button>

        {[["Same meaning", same], ["Next to it", beside]].map(([title, list]) => (list as typeof rows).length ? (
          <Section key={title as string} title={title as string}><List>{(list as typeof rows).map((other, index, all) => <WordRow key={other[7]} row={other} last={index === all.length - 1} />)}</List></Section>
        ) : null)}
        {latin !== easy ? <T size={13} color={colors.soft} style={{ paddingHorizontal: 4 }}>{`In the letters of the books: ${latin}`}</T> : null}
        </View>
      </ScrollView>
      {past ? <View style={{ position: "absolute", top: 0, left: 0, right: 0, backgroundColor: colors.brand }}><Stitch /></View> : null}
      </View>
    </View>
  );
}

function Form({ form }: { form?: Written }) {
  const colors = useColors();
  return <View style={{ flex: 1 }}>{form ? <><T size={15} weight="semi">{easyLetters(form[0])}</T><Script size={14} color={colors.soft} style={{ textAlign: "left" }}>{form[1]}</Script></> : <T color={colors.soft}>–</T>}</View>;
}
