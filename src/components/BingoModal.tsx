interface BingoModalProps {
  onDismiss: () => void;
  onRestart: () => void;
}

export function BingoModal({ onDismiss, onRestart }: BingoModalProps) {
  return (
    <div className="modal-backdrop" role="presentation">
      <div
        className="celebration-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bingo-modal-title"
        aria-describedby="bingo-modal-description"
      >
        <p className="celebration-kicker">Nice one</p>
        <h2 className="celebration-title" id="bingo-modal-title">
          BINGO!
        </h2>
        <p className="celebration-copy" id="bingo-modal-description">
          You closed a full line. Keep roaming for extra matches or reshuffle the room with a brand-new card.
        </p>

        <div className="celebration-actions">
          <button type="button" onClick={onDismiss} className="marker-button marker-button-secondary" autoFocus>
            Keep playing
          </button>
          <button type="button" onClick={onRestart} className="marker-button">
            Start fresh
          </button>
        </div>
      </div>
    </div>
  );
}
