import { useEffect, useRef, useState, type ReactNode } from "react";
import { Linking, View } from "react-native";
import { removeSounds, soundsKept } from "@/lib/files";
import { setLook, useMine } from "@/lib/kept";
import { isKept, keepSounds } from "@/lib/sound";
import { SITE, words } from "@/lib/words";
import { Button, Card, Leave, List, Page, Section, Segments, T, Top } from "@/ui/parts";
import { OpenRow } from "@/ui/Rows";
import { space, useColors } from "@/ui/theme";

const LOOKS = [{ id: "auto", text: "Auto", label: "Automatic, like the phone" }, { id: "light", text: "Light" }, { id: "dark", text: "Dark" }] as const;
const COMMON = 1000;

export default function Settings() {
  const colors = useColors();
  const { look } = useMine().settings;
  const [kept, setKept] = useState(soundsKept);
  const [state, setState] = useState<"" | "fetching" | "done" | "stopped">("");
  const [done, setDone] = useState(0);
  const goOn = useRef(true);
  useEffect(() => { goOn.current = true; return () => { goOn.current = false; }; }, []);

  const fetchCommon = async () => {
    const clips = [...words().rows].sort((a, b) => b[5] - a[5]).map((row) => row[6]).filter(Boolean).slice(0, COMMON);
    const wanted = clips.filter((clip) => !isKept(clip));
    goOn.current = true;
    setDone(clips.length - wanted.length);
    setState("fetching");
    const got = await keepSounds(wanted, (count) => setDone(clips.length - wanted.length + count), () => goOn.current);
    setKept(soundsKept());
    setState(got === wanted.length ? "done" : "stopped");
  };
  const part = (title: string, children: ReactNode) => <Section title={title}><Card style={{ gap: 12 }}>{children}</Card></Section>;
  const links = (children: ReactNode, list: Array<[title: string, address: string]>) => (
    <List>
      <View style={{ padding: space, gap: 12, borderBottomWidth: 1, borderBottomColor: colors.line }}>{children}</View>
      {list.map(([title, address], at) => <OpenRow key={title} out title={title} last={at === list.length - 1} onPress={() => { Linking.openURL(address).catch(() => {}); }} />)}
    </List>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.page }}>
      <Top title="Settings" left={<Leave to="/" />} />
      <Page>
        {part("Colours", <View style={{ flexDirection: "row" }}><Segments name="Colours" items={LOOKS} now={look} choose={setLook} /></View>)}
        {part("Sounds without internet", <>
          <T>Words and phrases always work without internet. A word’s sound is kept on your phone after you first hear it.</T>
          <T size={15} color={colors.soft}>{kept.count ? `${kept.count} sounds kept, ${(kept.bytes / 1e6).toFixed(1)} MB` : "No extra sounds kept yet"}</T>
          {state === "fetching" ? <><T weight="semi">{`Getting sounds: ${done} of ${COMMON}`}</T><Button quiet onPress={() => { goOn.current = false; }}>Stop</Button></> : <Button onPress={() => { void fetchCommon(); }}>Get the 1,000 most used words</Button>}
          {state === "done" ? <T size={15} color={colors.good}>Done. They now play without internet.</T> : state === "stopped" ? <T size={15}>It stopped before the end. Press again to go on from there.</T> : null}
          {kept.count && state !== "fetching" ? <Button quiet onPress={() => { removeSounds(); setKept(soundsKept()); setState(""); }}>Remove kept sounds</Button> : null}
        </>)}
        <Section title="Privacy">{links(<T>What you type, save and search stays on your phone. A sentence is sent to webutilia.com only when you press Listen and it has no stored sound, so that it can be spoken.</T>, [["Privacy policy", `${SITE}/privacy-policy`]])}</Section>
        <Section title="Where the words come from">{links(<>
          <T>Most words and sentences: Liaquat Ali and Masato Kobayashi (2024), Brahui Texts: Glossed and Translated Short Stories and Folktales, ILCAA, Tokyo, CC BY 4.0. The marks that split words were taken out, and the script and Urdu were added by Webutilia. Other words are from Denys Bray’s books of 1909 and 1934.</T>
          <T>The sound is an AI voice, not a recording of a person: the Brahui voice by qkhawaja, CC BY-NC 4.0.</T>
        </>, [["The book’s licence", "https://creativecommons.org/licenses/by/4.0/"], ["The voice", "https://huggingface.co/qkhawaja/brahui-tts-vits-browser"], ["Brahui on the web", `${SITE}/tools/dictionary/brahui-translator`]])}</Section>
        <T size={13} color={colors.soft} style={{ textAlign: "center", paddingTop: 12 }}>Brahui 2.0.0</T>
      </Page>
    </View>
  );
}
