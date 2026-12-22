import { Sparkles } from "lucide-react";

import type { Locale } from "../../masaTypes";
import { getNewYearCopy } from "./newYearCampaign";
import styles from "./newYear.module.scss";
import { fetchPageClient, useFields, readVunoraVisitorId } from "../../../../lib/vunora";
import { useLocale } from "next-intl";

interface NewYearTickerProps {
  locale: Locale;
  onOpen: () => void;
}

// The track is two identical halves and slides by exactly one of them. Each half
// repeats the message so it stays wider than the screen, even on desktop.
const HALVES = [0, 1];
const REPEATS = [0, 1, 2];

/** TV-style scrolling announcement; tapping it opens the promo pop-up. */
export function NewYearTicker({ locale, onOpen }: NewYearTickerProps) {
  const { data: cmsPage } = fetchPageClient("table", { locale: useLocale(), visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  const copy = getNewYearCopy(locale);

  return (
    <button
      type="button"
      className={styles.ticker}
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${copy.badge}: ${copy.headline}`}
    >
      <span className={styles.badgeWrap}>
        <span className={styles.badge}>
          <Sparkles size={13} strokeWidth={2.4} aria-hidden="true" />
          {f.new_year_ticker_badge_1 ?? copy.badge}
        </span>
      </span>

      <span className={styles.tickerWindow}>
        <span className={styles.track}>
          {HALVES.map((half) => (
            <span key={half} className={styles.trackHalf}>
              {REPEATS.map((repeat) => (
                <span key={repeat} className={styles.message}>
                  <span>✨ {f.new_year_ticker_headline_1 ?? copy.headline}</span>
                  <span className={styles.divider}>✦</span>
                  <span>
                    {f.new_year_ticker_body_line1_1 ?? copy.bodyLine1} {f.new_year_ticker_body_line2_1 ?? copy.bodyLine2}
                  </span>
                  <span className={styles.divider}>✦</span>
                  <span>{f.new_year_ticker_ticker_phone_1 ?? copy.tickerPhone}</span>
                  <span className={styles.divider}>✦</span>
                </span>
              ))}
            </span>
          ))}
        </span>
        {/* Replaces the moving track when the guest prefers reduced motion. */}
        <span className={styles.staticMessage}>{f.new_year_ticker_headline_2 ?? copy.headline}</span>
      </span>
    </button>
  );
}
