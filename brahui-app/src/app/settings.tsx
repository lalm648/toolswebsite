import { useEffect, useRef, useState, type ReactNode } from "react";
import { Linking, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { removeSounds, soundsKept } from "@/lib/files";
import { setLook, useMine } from "@/lib/kept";
import { isKept, keepSounds } from "@/lib/sound";
import { SITE, words } from "@/lib/words";
import { Button, Card, Chip, Heading, IconButton, T, Top } from "@/ui/parts";
import { useColors, WIDE } from "@/ui/theme";

const LOOKS = [["auto", "Like the phone"], ["light", "Light"], ["dark", "Dark"]] as const;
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
  const link = (children: string, address: string) => <T accessibilityRole="link" onPress={() => { Linking.openURL(address).catch(() => {}); }} weight="semi" color={colors.accent} style={{ paddingVertical: 10 }}>{children}</T>;
  const part = (title: string, children: ReactNode) => <View><Heading>{title}</Heading><Card style={{ gap: 12 }}>{children}</Card></View>;

  return (
    <View style={{ flex: 1, backgroundColor: colors.page }}>
      <Top title="Settings" left={<IconButton name="back" label="Back" color={colors.onBrand} onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))} />} />
      <ScrollView contentContainerStyle={{ padding: 12, paddingBottom: 40, gap: 8, width: "100%", maxWidth: WIDE, alignSelf: "center" }}>
        {part("Colours", <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>{LOOKS.map(([id, name]) => <Chip key={id} on={look === id} onPress={() => setLook(id)}>{name}</Chip>)}</View>)}
        {part("Sounds without internet", <>
          <T>Words and phrases always work without internet. A word’s sound is kept on your phone after you first hear it.</T>
          <T size={15} color={colors.soft}>{kept.count ? `${kept.count} sounds kept, ${(kept.bytes / 1e6).toFixed(1)} MB` : "No extra sounds kept yet"}</T>
          {state === "fetching" ? <><T weight="semi">{`Getting sounds: ${done} of ${COMMON}`}</T><Button quiet onPress={() => { goOn.current = false; }}>Stop</Button></> : <Button onPress={() => { void fetchCommon(); }}>Get the 1,000 most used words</Button>}
          {state === "done" ? <T size={15} color={colors.good}>Done. They now play without internet.</T> : state === "stopped" ? <T size={15}>It stopped before the end. Press again to go on from there.</T> : null}
          {kept.count && state !== "fetching" ? <Button quiet onPress={() => { removeSounds(); setKept(soundsKept()); setState(""); }}>Remove kept sounds</Button> : null}
        </>)}
        {part("Privacy", <>
          <T>What you type, save and search stays on your phone. A sentence is sent to webutilia.com only when you press Listen and it has no stored sound, so that it can be spoken.</T>
          {link("Privacy policy", `${SITE}/privacy-policy`)}
        </>)}
        {part("Where the words come from", <>
          <T size={15}>Most words and sentences: Liaquat Ali and Masato Kobayashi (2024), Brahui Texts: Glossed and Translated Short Stories and Folktales, ILCAA, Tokyo, CC BY 4.0. The marks that split words were taken out, and the script and Urdu were added by Webutilia. Other words are from Denys Bray’s books of 1909 and 1934.</T>
          <T size={15}>The sound is an AI voice, not a recording of a person: the Brahui voice by qkhawaja, CC BY-NC 4.0.</T>
          {link("The book’s licence", "https://creativecommons.org/licenses/by/4.0/")}
          {link("The voice", "https://huggingface.co/qkhawaja/brahui-tts-vits-browser")}
          {link("Brahui on the web", `${SITE}/tools/dictionary/brahui-translator`)}
        </>)}
        <T size={13} color={colors.soft} style={{ textAlign: "center", paddingTop: 12 }}>Brahui 2.0.0</T>
      </ScrollView>
    </View>
  );
}
