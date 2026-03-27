import { Statement } from "@/types";

export const statements: Statement[] = [
  {
    id: "1",
    date: "Jun 2015",
    year: 2015,
    topic: "immigration",
    statement: "Mexico will pay for the wall. 100%.",
    source: "Campaign announcement speech, June 16, 2015",
    reality:
      "Mexico never paid. Congress appropriated ~$15B in US taxpayer funds for barriers. The wall remained largely unfinished at the end of Trump's first term.",
    verdict: "broken-promise",
    icon: "🧱",
  },
  {
    id: "2",
    date: "Sep 2015",
    year: 2015,
    topic: "foreign-policy",
    statement: "I know more about ISIS than the generals do, believe me.",
    source: "Campaign rally, September 2015",
    reality:
      "ISIS was not eliminated. The caliphate's territorial defeat in Syria came in 2019, years later, requiring the same military establishment Trump dismissed.",
    verdict: "false",
    icon: "🌍",
  },
  {
    id: "3",
    date: "Jan 2016",
    year: 2016,
    topic: "economy",
    statement:
      "I will eliminate the US national debt in 8 years. It's not that complex.",
    source: "Washington Post interview, April 2016",
    reality:
      "The national debt grew by $7.8 trillion during Trump's first term — from $19.9T to $27.7T — the largest dollar increase under any president.",
    verdict: "broken-promise",
    icon: "💰",
  },
  {
    id: "4",
    date: "Mar 2016",
    year: 2016,
    topic: "healthcare",
    statement:
      "We're going to repeal and replace Obamacare. It will happen on day one.",
    source: "Campaign rally, March 2016",
    reality:
      "The ACA repeal failed in the Senate in July 2017. The ACA remained law throughout his first term and beyond.",
    verdict: "broken-promise",
    icon: "🏥",
  },
  {
    id: "5",
    date: "Apr 2017",
    year: 2017,
    topic: "economy",
    statement:
      "Trade wars are good and easy to win. When we lose $100B with a country, you can't lose.",
    source: "Twitter, March 2, 2018",
    reality:
      "The US–China trade war cost American businesses and consumers an estimated $316B. US farm exports to China fell sharply. China retaliated with tariffs on soybeans.",
    verdict: "false",
    icon: "📦",
  },
  {
    id: "6",
    date: "Feb 2020",
    year: 2020,
    topic: "healthcare",
    statement:
      "One day, it's like a miracle, it will disappear. By April, when it gets a little warmer, it miraculously goes away.",
    source: "White House meeting, February 2020, referring to COVID-19",
    reality:
      "COVID-19 did not disappear in April. By end of 2020, the US had over 350,000 deaths and 20 million cases — the highest of any nation.",
    verdict: "false",
    icon: "🦠",
  },
  {
    id: "7",
    date: "Nov 2020",
    year: 2020,
    topic: "elections",
    statement:
      "We won this election and we won it by a landslide. They're trying to steal it.",
    source: "White House statement, November 4, 2020",
    reality:
      "Biden won with 306 electoral votes and 81 million popular votes. 60+ court cases were dismissed. Trump's own AG Barr said there was 'no widespread fraud.'",
    verdict: "false",
    icon: "🗳️",
  },
  {
    id: "8",
    date: "Jan 2017",
    year: 2017,
    topic: "environment",
    statement:
      "I will cancel the Paris Climate Agreement. China doesn't have to do anything.",
    source: "Campaign promise, executed June 1, 2017",
    reality:
      "The US formally exited in November 2020. Biden rejoined on day one of his presidency. US carbon emissions continued rising in 2018–2019.",
    verdict: "partially-true",
    icon: "🌡️",
  },
  {
    id: "9",
    date: "Oct 2016",
    year: 2016,
    topic: "economy",
    statement:
      "I'll bring back steel and coal jobs. We'll have growth of 4%, 5%, even 6%.",
    source: "Campaign rally, October 2016",
    reality:
      "Coal jobs fell from 53,000 to 43,000 during Trump's first term. GDP averaged 2.5% pre-COVID, below the promised range.",
    verdict: "false",
    icon: "⛏️",
  },
  {
    id: "10",
    date: "Sep 2016",
    year: 2016,
    topic: "economy",
    statement:
      "I release my tax returns as soon as the audit is done. It's very simple.",
    source: "Presidential debate, September 2016",
    reality:
      "Trump fought disclosure in court for years. Returns were finally released by Congress in December 2022, showing years of minimal tax payments.",
    verdict: "broken-promise",
    icon: "📋",
  },
];

export const topics = [
  { id: "all", label: "ALL" },
  { id: "economy", label: "ECONOMY" },
  { id: "immigration", label: "IMMIGRATION" },
  { id: "healthcare", label: "HEALTH" },
  { id: "foreign-policy", label: "FOREIGN" },
  { id: "environment", label: "CLIMATE" },
  { id: "elections", label: "ELECTIONS" },
] as const;

export const verdictConfig = {
  false: { label: "FALSE", color: "text-red-400", bg: "bg-red-900/30 border-red-500/50" },
  misleading: { label: "MISLEADING", color: "text-orange-400", bg: "bg-orange-900/30 border-orange-500/50" },
  "partially-true": { label: "PARTIAL", color: "text-yellow-400", bg: "bg-yellow-900/30 border-yellow-500/50" },
  "broken-promise": { label: "BROKEN", color: "text-purple-400", bg: "bg-purple-900/30 border-purple-500/50" },
};
