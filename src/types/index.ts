export type Topic =
  | "all"
  | "economy"
  | "immigration"
  | "healthcare"
  | "foreign-policy"
  | "environment"
  | "elections";

export interface Statement {
  id: string;
  date: string;
  year: number;
  topic: Exclude<Topic, "all">;
  statement: string;
  source: string;
  reality: string;
  verdict: "false" | "misleading" | "partially-true" | "broken-promise";
  icon: string;
}
