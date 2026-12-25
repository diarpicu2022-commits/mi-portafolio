import type { Metadata } from "next";

import { alternativas } from "@/app/site-metadata";
import { QuestPage } from "@/components/mapa/quest-page";

export const metadata: Metadata = {
  title: "2D map · Diego Armando Pinta Cuasquen",
  description: "Diego's portfolio as a 2D pixel-art map you walk with the keyboard or touch controls.",
  alternates: alternativas("en", "/quest", "/en/quest"),
};

export default function Quest() {
  return <QuestPage locale="en" />;
}
