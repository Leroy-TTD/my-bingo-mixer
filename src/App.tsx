import { useState } from 'react';
import { useBingoGame } from './hooks/useBingoGame';
import { StartScreen } from './components/StartScreen';
import { GameScreen } from './components/GameScreen';
import { BingoModal } from './components/BingoModal';
import { CardDeckScreen } from './components/CardDeckScreen';
import type { GameMode } from './types';

function App() {
  const [mode, setMode] = useState<GameMode | null>(null);

  const {
    gameState,
    board,
    winningSquareIds,
    showBingoModal,
    startGame,
    handleSquareClick,
    resetGame,
    dismissModal,
  } = useBingoGame();

  if (mode === 'card-deck') {
    return <CardDeckScreen onExit={() => setMode(null)} />;
  }

  if (gameState === 'start') {
    return (
      <StartScreen
        onStart={(selectedMode) => {
          if (selectedMode === 'card-deck') {
            setMode('card-deck');
          } else {
            startGame();
          }
        }}
      />
    );
  }

  return (
    <>
      <GameScreen
        board={board}
        winningSquareIds={winningSquareIds}
        hasBingo={gameState === 'bingo'}
        onSquareClick={handleSquareClick}
        onReset={resetGame}
      />
      {showBingoModal && (
        <BingoModal onDismiss={dismissModal} onRestart={resetGame} />
      )}
    </>
  );
}

export default App;
