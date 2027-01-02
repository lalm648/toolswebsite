import type { IconName } from "./Icon";

/** The website names the lists of phrases, so a new one may come that has no picture here yet. */
const PICTURES: Record<string, IconName> = {
  greetings: "smile", talking: "speak", people: "people", home: "house", going: "pin", health: "heart", time: "clock", numbers: "number",
  Family: "people", Body: "body", "Food and water": "cup", Animals: "paw", Nature: "leaf", Time: "clock", Colours: "drop", "Useful words": "list",
};
export const pictureOf = (name: string): IconName => PICTURES[name] ?? "talk";
