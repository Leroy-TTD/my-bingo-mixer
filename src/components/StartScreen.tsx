interface StartScreenProps {
  onStart: () => void;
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
              <p className="info-card-label">How to play</p>
              <ul className="rule-list" aria-label="How to play">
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
            </section>

            <section className="info-card info-card-tilt-right accent-card">
              <p className="info-card-label">Room energy</p>
              <p className="accent-copy">
                Best with curious prompts, quick conversations, and a little competitive chaos.
              </p>

              <button onClick={onStart} className="marker-button w-full sm:w-auto">
                Start new card
              </button>

              <p className="micro-note">Handy on mobile. Fast to explain. Easy to pass around.</p>
            </section>
          </div>
        </section>
      </div>
    </div>
  );
}
