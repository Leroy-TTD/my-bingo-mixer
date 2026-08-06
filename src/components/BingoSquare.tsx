import type { BingoSquareData } from '../types';

interface BingoSquareProps {
  square: BingoSquareData;
  isWinning: boolean;
  onClick: () => void;
}

export function BingoSquare({ square, isWinning, onClick }: BingoSquareProps) {
  const stateClassName = square.isFreeSpace
    ? 'bingo-square bingo-square--free'
    : isWinning
      ? 'bingo-square bingo-square--winning'
      : square.isMarked
        ? 'bingo-square bingo-square--marked'
        : 'bingo-square bingo-square--idle';

  return (
    <button
      onClick={onClick}
      disabled={square.isFreeSpace}
      className={stateClassName}
      aria-pressed={square.isMarked}
      aria-label={square.isFreeSpace ? 'Free space already marked' : square.text}
    >
      <span className="bingo-square__surface">
        {square.isFreeSpace && <span className="free-space-stamp">Free</span>}
        <span className="bingo-square__text">{square.text}</span>
      </span>
      {square.isMarked && !square.isFreeSpace && (
        <span className="bingo-square__check" aria-hidden="true">
          ✓
        </span>
      )}
    </button>
  );
}
