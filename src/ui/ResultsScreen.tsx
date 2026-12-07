import type { RoundSummary } from '../core/types';
import { TEXTS } from '../data/texts';

/** The round's score, stars and numbers, the best score, and a button to play again. */
export function ResultsScreen({
  summary,
  best,
  newRecord,
  onReplay,
}: {
  summary: RoundSummary;
  best: number;
  newRecord: boolean;
  onReplay: () => void;
}) {
  const { score, stars } = summary;
  return (
    <div className="screen">
      <h1>{TEXTS.results.title}</h1>
      <p className="results-score">{score}</p>
      {/* A screen reader would spell out each star symbol; the label says it in words. */}
      <p className="results-stars" role="img" aria-label={`${String(stars)} ${TEXTS.results.starsLabel}`}>
        {'★'.repeat(stars) + '☆'.repeat(3 - stars)}
      </p>
      <p>{TEXTS.results.byStars[stars]}</p>
      <ul>
        <li>
          {TEXTS.results.completed}: {summary.completed}
        </li>
        <li>
          {TEXTS.results.expired}: {summary.expired}
        </li>
        <li>
          {TEXTS.results.incidents}: {summary.incidentsResolved}
        </li>
      </ul>
      <p>
        {TEXTS.results.best}: {best}
        {newRecord && <strong> {TEXTS.results.newRecord}</strong>}
      </p>
      <button type="button" onClick={onReplay}>
        {TEXTS.replayButton}
      </button>
    </div>
  );
}
