import { useEffect } from "react";
import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { play, stop, usePlaying } from "@/lib/sound";
import { rowOf, words } from "@/lib/words";
import { Button, Empty, Leave, List, Page, Top } from "@/ui/parts";
import { openWord, PhraseRow } from "@/ui/Rows";
import { useColors } from "@/ui/theme";

export default function Topic() {
  const { id = "" } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const { topics, first } = words();
  const topic = id.startsWith("first-") ? first[Number(id.slice(6))] : topics.find((item) => item.id === id);
  const busy = usePlaying() !== "";
  useEffect(() => stop, []);
  const rows = topic?.rows ?? [];
  const heard = rows.flatMap((row, at) => (row[4] ? [{ id: `topic-${at}`, sound: { clip: row[4] } }] : []));
  return (
    <View style={{ flex: 1, backgroundColor: colors.page }}>
      <Top title={topic?.title ?? "Phrases"} left={<Leave to="/phrases" />} />
      <Page>
        {heard.length > 1 ? <Button quiet wide icon={busy ? "stop" : "play"} onPress={() => { if (busy) stop(); else void play(heard); }}>{busy ? "Stop" : "Play all"}</Button> : null}
        {rows.length ? <List>
          {rows.map((phrase, at) => {
            const row = rowOf(phrase[0], phrase[1]);
            return <PhraseRow key={`${phrase[0]}-${phrase[2]}`} id={`topic-${at}`} phrase={phrase} last={at === rows.length - 1} onPress={row ? () => openWord(row[7]) : undefined} />;
          })}
        </List> : <Empty icon="talk" title="This list is not here any more" />}
      </Page>
    </View>
  );
}
