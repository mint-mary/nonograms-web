function getLineClues(line) {
  const clues = [];
  let streak = 0;

  for (const cell of line) {
    if (cell === 1) {
      streak += 1;
    } else if (streak > 0) {
      clues.push(streak);
      streak = 0;
    }
  }

  if (streak > 0) {
    clues.push(streak);
  }

  return clues.length > 0 ? clues : [0];
}

export function generateClues(solution) {
  if (!Array.isArray(solution) || solution.length === 0) {
    return { rows: [], cols: [] };
  }

  const rowCount = solution.length;
  const colCount = solution[0].length;

  const rows = solution.map((row) => getLineClues(row));

  const cols = [];
  for (let colIndex = 0; colIndex < colCount; colIndex += 1) {
    const column = [];
    for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
      column.push(solution[rowIndex][colIndex]);
    }
    cols.push(getLineClues(column));
  }

  return { rows, cols };
}