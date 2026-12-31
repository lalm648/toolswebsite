import { Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { easyLetters } from "@site/tools/brahui-easy.ts";
import { words } from "@/lib/words";
import { Icon } from "@/ui/Icon";
import { Card, Heading, T, Top } from "@/ui/parts";
import { useColors, WIDE } from "@/ui/theme";

export default function Phrases() {
  const colors = useColors();
  const { topics, first } = words();
  const line = (title: string, about: string, id: string, last: boolean) => (
    <Pressable key={id} accessibilityRole="button" onPress={() => router.push({ pathname: "/topic", params: { id } })} android_ripple={{ color: colors.ripple }} style={{ minHeight: 76, flexDirection: "row", alignItems: "center", paddingHorizontal: 18, paddingVertical: 10, gap: 12, borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.line }}>
      <View style={{ flex: 1 }}><T weight="semi" size={18}>{title}</T><T size={15} color={colors.soft} numberOfLines={1}>{about}</T></View>
      <Icon name="next" size={20} color={colors.soft} />
    </Pressable>
  );
  const three = (rows: Array<[latin: string, ...rest: unknown[]]>) => rows.slice(0, 3).map(([latin]) => easyLetters(latin)).join(", ");
  return (
    <View style={{ flex: 1, backgroundColor: colors.page }}>
      <Top title="Phrases" />
      <ScrollView contentContainerStyle={{ padding: 12, paddingBottom: 32, gap: 8, width: "100%", maxWidth: WIDE, alignSelf: "center" }}>
        <T size={15} color={colors.soft} style={{ paddingHorizontal: 4, paddingTop: 4 }}>Everything here plays without internet.</T>
        <Card style={{ padding: 0, overflow: "hidden" }}>{topics.map((topic, at) => line(topic.title, topic.id === "numbers" ? "1 to 100" : `${topic.rows[0][2]}, ${topic.rows[1][2]}`, topic.id, at === topics.length - 1))}</Card>
        <Heading>First words</Heading>
        <Card style={{ padding: 0, overflow: "hidden" }}>{first.map((group, at) => line(group.title, three(group.rows), `first-${at}`, at === first.length - 1))}</Card>
      </ScrollView>
    </View>
  );
}
