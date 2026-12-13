import { PUZZLES } from './data/puzzles';
import { useNonogram } from './engine/useNonogram';
import styles from './App.module.scss';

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
      <main className={styles.page}>
        <p>Рівні не знайдено</p>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Нонограми</h1>
        <nav className={styles['level-nav']} aria-label="Вибір рівня">
          {puzzles.map((puzzle) => (
            <button
              key={puzzle.id}
              type="button"
              className={styles.btn}
              onClick={() => selectPuzzle(puzzle.id)}
              aria-pressed={puzzle.id === currentPuzzle.id}
            >
              {puzzle.title}
            </button>
          ))}
        </nav>
      </header>

      <section className={styles.controls} aria-label="Керування грою">
        <button
          type="button"
          className={styles.btn}
          onClick={() => setMode(interactionModes.FILL)}
          aria-pressed={mode === interactionModes.FILL}
        >
          Зафарбувати
        </button>
        <button
          type="button"
          className={styles.btn}
          onClick={() => setMode(interactionModes.CROSS)}
          aria-pressed={mode === interactionModes.CROSS}
        >
          Хрестик
        </button>
        <button
          type="button"
          className={`${styles.btn} ${styles['btn-reset']}`}
          onClick={resetBoard}
        >
          Скинути
        </button>
      </section>

      {isWon && (
        <div className={styles['win-banner']} role="status">
          Рівень «{currentPuzzle.title}» пройдено!
        </div>
      )}

      <section className={styles['board-card']} aria-label="Ігрове поле">
        <div className={styles['board-layout']}>
          <ul className={styles['col-clues']} aria-label="Підказки стовпців">
            {clues.cols.map((colClues, colIndex) => (
              <li
                key={colIndex}
                className={styles['col-clue-item']}
                aria-label={`Стовпець ${colIndex + 1}: ${colClues.join(' ')}`}
              >
                {colClues.map((num, idx) => (
                  <span key={idx}>{num}</span>
                ))}
              </li>
            ))}
          </ul>

          <ul className={styles['row-clues']} aria-label="Підказки рядків">
            {clues.rows.map((rowClues, rowIndex) => (
              <li
                key={rowIndex}
                className={styles['row-clue-item']}
                aria-label={`Рядок ${rowIndex + 1}: ${rowClues.join(' ')}`}
              >
                {rowClues.map((num, idx) => (
                  <span key={idx}>{num}</span>
                ))}
              </li>
            ))}
          </ul>

          <div
            className={styles.grid}
            role="grid"
            aria-label={`Поле ${currentPuzzle.rows} на ${currentPuzzle.cols}`}
          >
            {board.map((row, rowIndex) => (
              <div key={rowIndex} className={styles['grid-row']} role="row">
                {row.map((cellState, colIndex) => {
                  const symbol = cellState === 'crossed' ? '×' : '';

                  return (
                    <button
                      key={`${rowIndex}-${colIndex}`}
                      type="button"
                      role="gridcell"
                      className={styles.cell}
                      data-state={cellState}
                      disabled={isWon}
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
        </div>
      </section>
    </main>
  );
}

export default App;