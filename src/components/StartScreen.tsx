import type { GameMode } from '../types';

interface StartScreenProps {
  onStart: (mode: GameMode) => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="app-shell">
      <div className="notebook-page start-layout">
        <section className="paper-panel hero-note">
          <span className="paper-tape paper-tape-left" aria-hidden="true"></span>
          <span className="paper-tape paper-tape-right" aria-hidden="true"></span>

          <p className="hero-eyebrow">Icebreaker worksheet</p>
          <h1 className="brand-title">Bingo Mixer</h1>
          <p className="hero-copy">
            A playful people-finding card for awkward rooms, new teams, and events that need a little momentum.
          </p>

          <div className="hero-grid">
            <section className="info-card info-card-tilt-left">
              <p className="info-card-label">Bingo Card</p>
              <ul className="rule-list" aria-label="How to play Bingo">
                <li>
                  <span className="rule-bullet">1</span>
                  Find someone who matches a square.
                </li>
                <li>
                  <span className="rule-bullet">2</span>
                  Mark it and keep moving through the room.
                </li>
                <li>
                  <span className="rule-bullet">3</span>
                  Complete a line and call your bingo.
                </li>
              </ul>
              <button onClick={() => onStart('bingo')} className="marker-button w-full mt-4">
                Start bingo card
              </button>
            </section>

            <section className="info-card info-card-tilt-right accent-card">
              <p className="info-card-label">Card Deck Shuffle</p>
              <ul className="rule-list" aria-label="How to play Card Deck Shuffle">
                <li>
                  <span className="rule-bullet">1</span>
                  Everyone gets their own shuffled deck.
                </li>
                <li>
                  <span className="rule-bullet">2</span>
                  Tap the card to reveal a random question.
                </li>
                <li>
                  <span className="rule-bullet">3</span>
                  Find someone it fits — or own it yourself.
                </li>
              </ul>
              <button onClick={() => onStart('card-deck')} className="marker-button w-full mt-4">
                Shuffle the deck ✦
              </button>
              <p className="micro-note">Solo or group. No board needed.</p>
            </section>
          </div>
        </section>
      </div>
    </div>
  );
}
