import { useMemo, useState } from 'react';
import {
  CELL_STATES,
  INTERACTION_MODES,
  checkWin,
  createEmptyBoard,
  generateClues,
  toggleCell,
} from './index';

export function useNonogram(puzzles, initialPuzzleId) {
  const initialPuzzle =
    puzzles.find((item) => item.id === initialPuzzleId) ?? puzzles[0];

  const [currentPuzzleId, setCurrentPuzzleId] = useState(initialPuzzle?.id);
  const [board, setBoard] = useState(() =>
    initialPuzzle
      ? createEmptyBoard(initialPuzzle.rows, initialPuzzle.cols)
      : [],
  );
  const [mode, setMode] = useState(INTERACTION_MODES.FILL);

  const currentPuzzle = useMemo(
    () => puzzles.find((item) => item.id === currentPuzzleId) ?? puzzles[0],
    [puzzles, currentPuzzleId],
  );

  const clues = useMemo(
    () => (currentPuzzle ? generateClues(currentPuzzle.solution) : { rows: [], cols: [] }),
    [currentPuzzle],
  );

  const isWon = useMemo(
    () => (currentPuzzle ? checkWin(board, currentPuzzle.solution) : false),
    [board, currentPuzzle],
  );

  const selectPuzzle = (puzzleId) => {
    const nextPuzzle = puzzles.find((item) => item.id === puzzleId);
    if (!nextPuzzle) {
      return;
    }

    setCurrentPuzzleId(nextPuzzle.id);
    setBoard(createEmptyBoard(nextPuzzle.rows, nextPuzzle.cols));
  };

  const resetBoard = () => {
    if (!currentPuzzle) {
      return;
    }

    setBoard(createEmptyBoard(currentPuzzle.rows, currentPuzzle.cols));
  };

  const handleCellClick = (row, col, overrideMode) => {
    if (!currentPuzzle || isWon) {
      return;
    }

    const activeMode = overrideMode ?? mode;
    setBoard((prevBoard) => toggleCell(prevBoard, row, col, activeMode));
  };

  return {
    puzzles,
    currentPuzzle,
    clues,
    board,
    mode,
    isWon,
    cellStates: CELL_STATES,
    interactionModes: INTERACTION_MODES,
    setMode,
    selectPuzzle,
    resetBoard,
    handleCellClick,
  };
}