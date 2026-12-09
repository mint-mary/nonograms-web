import { PUZZLES } from './data/puzzles';
import { useNonogram } from './engine/useNonogram';

function App() {
  const {
    puzzles,
    currentPuzzle,
    clues,
    board,
    mode,
    isWon,
    interactionModes,
    setMode,
    selectPuzzle,
    resetBoard,
    handleCellClick,
  } = useNonogram(PUZZLES);

  if (!currentPuzzle) {
    return (
      <main>
        <p>Рівні не знайдено</p>
      </main>
    );
  }

  return (
    <main>
      <header>
        <h1>Нонограми</h1>
        <nav aria-label="Вибір рівня">
          {puzzles.map((puzzle) => (
            <button
              key={puzzle.id}
              type="button"
              onClick={() => selectPuzzle(puzzle.id)}
              aria-pressed={puzzle.id === currentPuzzle.id}
            >
              {puzzle.title}
            </button>
          ))}
        </nav>
      </header>

      <section aria-label="Керування грою">
        <button
          type="button"
          onClick={() => setMode(interactionModes.FILL)}
          aria-pressed={mode === interactionModes.FILL}
        >
          Зафарбувати
        </button>
        <button
          type="button"
          onClick={() => setMode(interactionModes.CROSS)}
          aria-pressed={mode === interactionModes.CROSS}
        >
          Хрестик
        </button>
        <button type="button" onClick={resetBoard}>
          Скинути
        </button>
      </section>

      {isWon && (
        <div role="status">
          Рівень «{currentPuzzle.title}» пройдено!
        </div>
      )}

      <section aria-label="Ігрове поле">
        <div>
          <strong>Підказки стовпців:</strong>
          <ul>
            {clues.cols.map((colClues, colIndex) => (
              <li key={colIndex}>
                Стовпець {colIndex + 1}: {colClues.join(' ')}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <strong>Підказки рядків:</strong>
          <ul>
            {clues.rows.map((rowClues, rowIndex) => (
              <li key={rowIndex}>
                Рядок {rowIndex + 1}: {rowClues.join(' ')}
              </li>
            ))}
          </ul>
        </div>

        <div role="grid" aria-label={`Поле ${currentPuzzle.rows} на ${currentPuzzle.cols}`}>
          {board.map((row, rowIndex) => (
            <div key={rowIndex} role="row">
              {row.map((cellState, colIndex) => {
                const symbol =
                  cellState === 'filled' ? '■' : cellState === 'crossed' ? '×' : '·';

                return (
                  <button
                    key={`${rowIndex}-${colIndex}`}
                    type="button"
                    role="gridcell"
                    onClick={() => handleCellClick(rowIndex, colIndex)}
                    onContextMenu={(event) => {
                      event.preventDefault();
                      handleCellClick(rowIndex, colIndex, interactionModes.CROSS);
                    }}
                    aria-label={`Рядок ${rowIndex + 1}, стовпець ${colIndex + 1}, стан: ${cellState}`}
                  >
                    {symbol}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;