import { View } from "react-native";
import { router } from "expo-router";
import { easyLetters } from "@site/tools/brahui-easy.ts";
import { words } from "@/lib/words";
import type { IconName } from "@/ui/Icon";
import { List, Page, Section, T, Top } from "@/ui/parts";
import { OpenRow } from "@/ui/Rows";
import { useColors } from "@/ui/theme";

/** The website names the lists, so a new one may come that has no picture here yet. */
const PICTURES: Record<string, IconName> = {
  greetings: "smile", talking: "speak", people: "people", home: "house", going: "pin", health: "heart", time: "clock", numbers: "number",
  Family: "people", Body: "body", "Food and water": "cup", Animals: "paw", Nature: "leaf", Time: "clock", Colours: "drop", "Useful words": "list",
};

export default function Phrases() {
  const colors = useColors();
  const { topics, first } = words();
  const open = (id: string) => router.push({ pathname: "/topic", params: { id } });
  return (
    <View style={{ flex: 1, backgroundColor: colors.page }}>
      <Top title="Phrases" right={<T size={14} color={colors.softOnBrand} style={{ paddingRight: 12 }}>Plays without internet</T>} />
      <Page inTabs>
        <List>{topics.map(({ id, title, rows }, at) => <OpenRow key={id} icon={PICTURES[id] ?? "talk"} title={title} about={id === "numbers" ? "1 to 100" : `${rows[0][2]}, ${rows[1][2]}`} last={at === topics.length - 1} onPress={() => open(id)} />)}</List>
        <Section title="First words">
          <List>{first.map(({ title, rows }, at) => <OpenRow key={title} icon={PICTURES[title] ?? "list"} title={title} about={rows.slice(0, 3).map(([latin]) => easyLetters(latin)).join(", ")} last={at === first.length - 1} onPress={() => open(`first-${at}`)} />)}</List>
        </Section>
      </Page>
    </View>
  );
}
