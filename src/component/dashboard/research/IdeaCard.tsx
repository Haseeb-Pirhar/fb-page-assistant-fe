import { Card } from "@/component/shared";
import type { Idea } from "@/types";

export const IdeaCard = ({ idea }: { idea: Idea }) => (
  <Card><h3 className="font-semibold">{idea.title}</h3><p>{idea.detail}</p></Card>
);
