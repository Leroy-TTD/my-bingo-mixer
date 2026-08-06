import { useState } from 'react';
import type { BingoSquareData } from '../types';
import { BingoBoard } from './BingoBoard';

interface GameScreenProps {
  board: BingoSquareData[];
  winningSquareIds: Set<number>;
  hasBingo: boolean;
  onSquareClick: (squareId: number) => void;
  onReset: () => void;
}

export function GameScreen({
  board,
  winningSquareIds,
  hasBingo,
  onSquareClick,
  onReset,
}: GameScreenProps) {
  const [showRestartPrompt, setShowRestartPrompt] = useState(false);
  const markedSquares = board.filter((square) => square.isMarked && !square.isFreeSpace).length;

  function handleSquarePress(squareId: number) {
    if (showRestartPrompt) {
      setShowRestartPrompt(false);
    }

    onSquareClick(squareId);
  }

  return (
    <div className="app-shell">
      <div className="notebook-page">
        <section className="paper-panel game-layout">
          <div className="game-main">
            <header className="game-header">
              <div>
                <p className="hero-eyebrow">Current card</p>
                <h1 className="game-title">Bingo Mixer</h1>
              </div>

              <div className="header-actions">
                <span className="status-chip">{markedSquares} / 24 marked</span>
                <button
                  type="button"
                  className="marker-button marker-button-secondary"
                  onClick={() => setShowRestartPrompt((current) => !current)}
                  aria-expanded={showRestartPrompt}
                  aria-controls="restart-panel"
                >
                  New card
                </button>
              </div>
            </header>

            <div className="helper-strip">
              <p>
                {hasBingo
                  ? 'Line complete. Keep mingling for extra squares or shuffle a fresh card.'
                  : 'Tap a square when you find a match. Your current card stays put if you refresh.'}
              </p>
            </div>

            {showRestartPrompt && (
              <div className="restart-sheet" id="restart-panel">
                <p className="restart-title">Start over?</p>
                <p className="restart-copy">This clears the current card and sends you back to the cover page.</p>
                <div className="restart-actions">
                  <button
                    type="button"
                    className="marker-button marker-button-secondary"
                    onClick={() => setShowRestartPrompt(false)}
                  >
                    Keep this card
                  </button>
                  <button type="button" className="marker-button" onClick={onReset}>
                    Yes, start fresh
                  </button>
                </div>
              </div>
            )}

            {hasBingo && (
              <div className="bingo-banner" role="status" aria-live="polite">
                <span className="bingo-banner-star" aria-hidden="true">
                  ★
                </span>
                Bingo line unlocked
              </div>
            )}

            <BingoBoard
              board={board}
              winningSquareIds={winningSquareIds}
              onSquareClick={handleSquarePress}
            />
          </div>

          <aside className="session-note">
            <p className="info-card-label">Field notes</p>
            <ul className="note-list">
              <li>Ask follow-up questions when someone matches a square.</li>
              <li>The center space is already free, so a diagonal is always in play.</li>
              <li>Marked a square by mistake? Tap it again to undo it.</li>
            </ul>
          </aside>
        </section>
      </div>
    </div>
  );
}
