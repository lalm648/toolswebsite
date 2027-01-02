import { View } from "react-native";
import { router } from "expo-router";
import { words } from "@/lib/words";
import { Page, Section, T, Top } from "@/ui/parts";
import { Rise } from "@/ui/motion";
import { pictureOf } from "@/ui/pictures";
import { Tile } from "@/ui/Rows";
import { useColors } from "@/ui/theme";

type Entry = { id: string; name: string; title: string; about: string };
const pairs = (list: Entry[]) => list.flatMap((entry, at) => (at % 2 ? [] : [[entry, list[at + 1] as Entry | undefined] as const]));

export default function Phrases() {
  const colors = useColors();
  const { topics, first } = words();
  const tiles = (list: Entry[]) => (
    <View style={{ gap: 12 }}>
      {pairs(list).map(([one, two], at) => (
        <Rise key={one.id} at={at}><View style={{ flexDirection: "row", gap: 12 }}>
          {[one, two].map((entry, side) => (entry ? <Tile key={entry.id} icon={pictureOf(entry.name)} title={entry.title} about={entry.about} onPress={() => router.push({ pathname: "/topic", params: { id: entry.id } })} /> : <View key={side} style={{ flex: 1 }} />))}
        </View></Rise>
      ))}
    </View>
  );
  return (
    <View style={{ flex: 1, backgroundColor: colors.page }}>
      <Top title="Phrases" right={<T size={14} color={colors.softOnBrand} style={{ paddingRight: 16 }}>Plays without internet</T>} />
      <Page inTabs>
        {tiles(topics.map(({ id, title, rows }) => ({ id, name: id, title, about: id === "numbers" ? "1 to 100" : `${rows.length} phrases` })))}
        <Section title="First words">{tiles(first.map(({ title, rows }, at) => ({ id: `first-${at}`, name: title, title, about: `${rows.length} words` })))}</Section>
      </Page>
    </View>
  );
}
