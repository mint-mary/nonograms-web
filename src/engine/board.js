export const CELL_STATES = {
  EMPTY: 'empty',
  FILLED: 'filled',
  CROSSED: 'crossed',
};

export const INTERACTION_MODES = {
  FILL: 'fill',
  CROSS: 'cross',
};

export function createEmptyBoard(rows, cols) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => CELL_STATES.EMPTY),
  );
}

export function toggleCell(board, row, col, mode = INTERACTION_MODES.FILL) {
  if (
    !Array.isArray(board) ||
    row < 0 ||
    row >= board.length ||
    col < 0 ||
    col >= board[row].length
  ) {
    return board;
  }

  const currentState = board[row][col];
  let nextState = currentState;

  if (mode === INTERACTION_MODES.FILL) {
    nextState =
      currentState === CELL_STATES.FILLED
        ? CELL_STATES.EMPTY
        : CELL_STATES.FILLED;
  } else if (mode === INTERACTION_MODES.CROSS) {
    nextState =
      currentState === CELL_STATES.CROSSED
        ? CELL_STATES.EMPTY
        : CELL_STATES.CROSSED;
  }

  if (nextState === currentState) {
    return board;
  }

  return board.map((currentRow, rIdx) => {
    if (rIdx !== row) {
      return currentRow;
    }

    return currentRow.map((cell, cIdx) => (cIdx === col ? nextState : cell));
  });
}