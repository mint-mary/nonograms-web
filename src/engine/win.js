import { CELL_STATES } from './board';

export function checkWin(board, solution) {
  if (!Array.isArray(board) || !Array.isArray(solution)) {
    return false;
  }

  if (board.length !== solution.length || solution.length === 0) {
    return false;
  }

  for (let row = 0; row < solution.length; row += 1) {
    if (!Array.isArray(board[row]) || board[row].length !== solution[row].length) {
      return false;
    }

    for (let col = 0; col < solution[row].length; col += 1) {
      const shouldBeFilled = solution[row][col] === 1;
      const isFilled = board[row][col] === CELL_STATES.FILLED;

      if (shouldBeFilled !== isFilled) {
        return false;
      }
    }
  }

  return true;
}