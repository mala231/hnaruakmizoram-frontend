import { t } from "@/lib/i18n";
import TickerMarquee from "@/components/TickerMarquee";

interface TickerProps {
  lang: string;
}

const FALLBACK_ITEMS = [
  "New job vacancy available in Aizawl, apply now!",
  "Urgent requirement: Driver and Sales Assistant.",
  "Office Assistant position open.",
  "Computer Operator needed immediately.",
  "Teacher job vacancy announced.",
];

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default async function Ticker({ lang }: TickerProps) {
  let items: string[] = [];

  try {
    const res = await fetch(`${API_URL}/api/tickers`, { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        items = json.data.map((r: { text: string }) => r.text);
      }
    }
  } catch {
    // Silently fall back to static items on API error
  }

  const displayItems = items.length > 0 ? items : FALLBACK_ITEMS;
  const tickerText = displayItems.join("        ✦        ") + "        ✦        ";
  const label = t("home.latest_ticker", lang);

  return <TickerMarquee tickerText={tickerText} label={label} />;
}
