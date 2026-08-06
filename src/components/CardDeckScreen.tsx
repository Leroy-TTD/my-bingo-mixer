import { useState, useCallback, useEffect } from 'react';
import { questions } from '../data/questions';

interface CardDeckScreenProps {
  onExit: () => void;
}

type CardState = 'idle' | 'flying';
type CardResult = 'pass' | 'fail';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function CardDeckScreen({ onExit }: CardDeckScreenProps) {
  const [deck, setDeck] = useState<string[]>(() => shuffle(questions));
  const [index, setIndex] = useState(0);
  const [cardState, setCardState] = useState<CardState>('idle');
  const [exitDir, setExitDir] = useState<'left' | 'right'>('right');
  const [results, setResults] = useState<CardResult[]>([]);
  const [isDealing, setIsDealing] = useState(true);

  const isDone = index >= deck.length;

  // Auto-deal first card on mount
  useEffect(() => {
    const t = setTimeout(() => setIsDealing(false), 380);
    return () => clearTimeout(t);
  }, []);

  const advance = useCallback((result: CardResult) => {
    if (cardState !== 'idle' || isDone || isDealing) return;
    const dir: 'left' | 'right' = result === 'fail' ? 'left' : 'right';
    setExitDir(dir);
    setResults((r) => [...r, result]);
    setCardState('flying');
  }, [cardState, isDone, isDealing]);

  useEffect(() => {
    if (cardState !== 'flying') return;
    const t = setTimeout(() => {
      setIndex((i) => i + 1);
      setCardState('idle');
    }, 340);
    return () => clearTimeout(t);
  }, [cardState]);

  const reshuffle = useCallback(() => {
    setDeck(shuffle(questions));
    setIndex(0);
    setCardState('idle');
    setResults([]);
    setIsDealing(true);
    setTimeout(() => setIsDealing(false), 380);
  }, []);

  const remaining = deck.length - index;
  const progress = Math.round((index / deck.length) * 100);
  const passCount = results.filter((r) => r === 'pass').length;
  const failCount = results.filter((r) => r === 'fail').length;

  return (
    <div className="app-shell">
      <div className="notebook-page deck-layout">
        {/* Header */}
        <header className="deck-header">
          <button
            onClick={onExit}
            className="marker-button marker-button-secondary deck-back-btn"
            aria-label="Back to start"
          >
            ← Back
          </button>
          <div className="deck-progress-wrap">
            <span className="deck-counter">
              {isDone ? 'Deck done' : `${index + 1} / ${deck.length}`}
            </span>
            <div className="deck-progress-bar" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <div className="deck-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            {results.length > 0 && (
              <div className="deck-score-row">
                <span className="deck-score deck-score-pass">✓ {passCount}</span>
                <span className="deck-score deck-score-fail">✗ {failCount}</span>
              </div>
            )}
          </div>
          <button
            onClick={reshuffle}
            className="marker-button marker-button-secondary deck-shuffle-btn"
            aria-label="Reshuffle deck"
          >
            ↺ Shuffle
          </button>
        </header>

        {/* Card stack */}
        <main className="deck-stage" aria-live="polite">
          {isDone ? (
            <div className="deck-empty paper-panel">
              <span className="paper-tape paper-tape-left" aria-hidden="true" />
              <span className="paper-tape paper-tape-right" aria-hidden="true" />
              <p className="deck-empty-title">Deck cleared!</p>
              <div className="deck-final-score">
                <span className="deck-final-pass">✓ {passCount} yes</span>
                <span className="deck-final-fail">✗ {failCount} nope</span>
              </div>
              <p className="deck-empty-copy">out of {deck.length} prompts</p>
              <button onClick={reshuffle} className="marker-button mt-4">
                ↺ Shuffle &amp; go again
              </button>
            </div>
          ) : (
            <>
              {/* Ghost cards for depth illusion */}
              {remaining >= 3 && (
                <div className="deck-ghost deck-ghost-3" aria-hidden="true" />
              )}
              {remaining >= 2 && (
                <div className="deck-ghost deck-ghost-2" aria-hidden="true" />
              )}

              {/* Active card — face-down while dealing, face-up otherwise */}
              {isDealing ? (
                <div className="deck-card deck-card-back" aria-hidden="true">
                  <span className="deck-card-back-pattern" aria-hidden="true">✦</span>
                </div>
              ) : (
                <div
                  className={`deck-card deck-card-face${cardState === 'flying' ? ` deck-card-fly-${exitDir}` : ''}`}
                  role="region"
                  aria-label={`Card ${index + 1}: ${deck[index]}`}
                >
                  <p className="deck-card-question">{deck[index]}</p>
                  <span className="deck-card-badge">{index + 1}</span>
                </div>
              )}
            </>
          )}
        </main>

        {/* Action buttons */}
        {!isDone && !isDealing && (
          <div className="deck-actions">
            <button
              className="deck-action-btn deck-action-fail"
              onClick={() => advance('fail')}
              aria-label="Nope — fly left"
              disabled={cardState === 'flying'}
            >
              <span className="deck-action-icon">✗</span>
              <span className="deck-action-label">Nope</span>
            </button>
            <p className="deck-hint micro-note">
              {remaining} card{remaining === 1 ? '' : 's'} left
            </p>
            <button
              className="deck-action-btn deck-action-pass"
              onClick={() => advance('pass')}
              aria-label="Yes! — fly right"
              disabled={cardState === 'flying'}
            >
              <span className="deck-action-icon">✓</span>
              <span className="deck-action-label">Yes!</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
