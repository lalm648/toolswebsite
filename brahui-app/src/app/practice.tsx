/* Ten words, one at a time: hear it, read it, choose what it means. */
import { useEffect, useState } from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { DictionaryRow } from "@site/data/brahui-address.ts";
import { easyLetters } from "@site/tools/brahui-easy.ts";
import { setBest, useMine } from "@/lib/kept";
import { fetchAhead, play, stop } from "@/lib/sound";
import { rowAt, rowOf, words } from "@/lib/words";
import { Icon } from "@/ui/Icon";
import { Pop, Progress, Rise, Tap } from "@/ui/motion";
import { Button, Card, Leave, List, Listen, Page, Script, Section, T, Top } from "@/ui/parts";
import { WordRow } from "@/ui/Rows";
import { space, useColors, WIDE } from "@/ui/theme";

const TEN = 10;
type Question = { row: DictionaryRow; choices: string[] };
const mixed = <V,>(list: V[]) => { const out = [...list]; for (let at = out.length - 1; at > 0; at--) { const to = Math.floor(Math.random() * (at + 1)); [out[at], out[to]] = [out[to], out[at]]; } return out; };
const sense = (row: DictionaryRow) => row[3].split(", ")[0];

function questions(saved: string[]): Question[] {
  const all = words().rows;
  const mine = mixed(saved.map(rowAt).filter((row) => row !== undefined).filter((row) => row[6]));
  const easy = mixed(words().first.flatMap(({ rows }) => rows.map((phrase) => rowOf(phrase[0], phrase[1]))).filter((row) => row !== undefined).filter((row) => row[6]));
  const common = mixed(all.filter((row) => row[5] >= 10 && row[6]));
  const picked = [...new Set([...mine, ...easy, ...common])].slice(0, TEN);
  const meanings = new Map(all.map((row) => [row, new Set(row[3].split(", "))]));
  return mixed(picked).map((row) => {
    // A wrong answer is a meaning this word, or another one spelled the same, does not have.
    const right = new Set(all.filter((other) => easyLetters(other[0]) === easyLetters(row[0])).flatMap((other) => [...meanings.get(other)!]));
    const wrong: string[] = [];
    for (const other of mixed([...common, ...easy])) {
      if (wrong.length === 3) break;
      if (!right.has(sense(other)) && !wrong.includes(sense(other)) && (other[2] === row[2] || common.length < 50 || wrong.length > 0)) wrong.push(sense(other));
    }
    return { row, choices: mixed([sense(row), ...wrong]) };
  });
}

export default function Practice() {
  const colors = useColors();
  const { bottom } = useSafeAreaInsets();
  const saved = useMine().words;
  const [list, setList] = useState(() => questions(saved));
  const [at, setAt] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [missed, setMissed] = useState<DictionaryRow[]>([]);
  const now = list[at] as Question | undefined;

  useEffect(() => () => stop(), []);
  useEffect(() => { fetchAhead(list.map(({ row }) => row[6])); }, [list]);
  useEffect(() => { if (now) void play([{ id: "practice", sound: { clip: now.row[6] } }]); }, [now]);

  const choose = (choice: string) => {
    if (!now || chosen) return;
    setChosen(choice);
    if (choice !== sense(now.row)) setMissed([...missed, now.row]);
  };
  const next = () => { if (at === list.length - 1) setBest(list.length - missed.length); setChosen(null); setAt(at + 1); };
  const again = () => { setList(questions([...missed.map((row) => row[7]), ...saved])); setAt(0); setMissed([]); setChosen(null); };

  return (
    <View style={{ flex: 1, backgroundColor: colors.page }}>
      <Top title={now ? `Word ${at + 1} of ${list.length}` : "Practice"} left={<Leave to="/saved" name="close" label="Leave practice" />}>
        <View style={{ marginHorizontal: space + 4, marginBottom: 12 }}><Progress part={at / list.length} color={colors.sound} back="#00000033" /></View>
      </Top>
      <Page key={at}>
        {now ? (
          <>
            <Rise><Card style={{ alignItems: "center", paddingVertical: 24, gap: 4 }}>
              <Script bold size={40} style={{ textAlign: "center" }}>{now.row[1]}</Script>
              <T weight="bold" size={28} style={{ textAlign: "center" }}>{easyLetters(now.row[0])}</T>
              <View style={{ marginTop: 10 }}><Listen id="practice" sound={{ clip: now.row[6] }} word={easyLetters(now.row[0])} big="Listen again" /></View>
            </Card></Rise>
            <T color={colors.soft} style={{ paddingHorizontal: 4 }}>What does it mean?</T>
            {now.choices.map((choice) => {
              const right = chosen !== null && choice === sense(now.row);
              const wrong = chosen === choice && !right;
              return (
                <Pop wide key={choice} on={right || wrong} shake={wrong}>
                <Tap accessibilityRole="button" accessibilityState={{ selected: chosen === choice, disabled: chosen !== null }} accessibilityLabel={right ? `${choice}, right` : wrong ? `${choice}, not this one` : choice} disabled={chosen !== null} onPress={() => choose(choice)}
                  style={{ minHeight: 58, borderRadius: 18, paddingHorizontal: space + 2, flexDirection: "row", alignItems: "center", overflow: "hidden", backgroundColor: right ? colors.goodTint : wrong ? colors.tint : colors.card, boxShadow: colors.rowShadow, opacity: chosen && !right && !wrong ? 0.55 : 1 }}>
                  <T weight="semi" size={17} color={right ? colors.good : colors.ink} style={{ flex: 1 }}>{choice}</T>
                  {right ? <Icon name="done" color={colors.good} /> : wrong ? <Icon name="close" color={colors.soft} /> : null}
                </Tap>
                </Pop>
              );
            })}
          </>
        ) : (
          <>
            <Rise><Card style={{ alignItems: "center", paddingVertical: 28, gap: 6 }}>
              <T weight="bold" size={40} color={colors.accent}>{`${list.length - missed.length} of ${list.length}`}</T>
              <T style={{ textAlign: "center" }}>{missed.length ? "The words you missed come back in the next round." : "Every word right."}</T>
            </Card></Rise>
            {missed.length ? <Section title="Words to practise"><List>{missed.map((row, index) => <WordRow key={row[7]} row={row} />)}</List></Section> : null}
            <Button wide onPress={again}>Practise again</Button>
            <Button wide quiet onPress={() => (router.canGoBack() ? router.back() : router.replace("/saved"))}>Done</Button>
          </>
        )}
      </Page>
      {/* Always in view, however long the meanings are. */}
      {now && chosen ? (
        <View style={{ backgroundColor: colors.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, boxShadow: colors.raised, paddingBottom: bottom }}>
          <View style={{ width: "100%", maxWidth: WIDE, alignSelf: "center", paddingHorizontal: space, paddingVertical: 12 }}><Button wide onPress={next}>{at === list.length - 1 ? "See the result" : "Next word"}</Button></View>
        </View>
      ) : null}
    </View>
  );
}
