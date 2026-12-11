import { Cell } from './Cell';
import { RowClues, ColClues } from './CluesPanel';

export function GameBoard({ board, clues, onCellClick, isWon }) {
  const cols = board[0]?.length ?? 0;

  return (
    <section className="game-board" aria-label="Ігрове поле нонограми">
      <div className="game-board__corner" />
      <ColClues clues={clues.cols} />
      <RowClues clues={clues.rows} />

      <div
        className="game-board__grid"
        role="grid"
        style={{ '--cols': cols }}
      >
        {board.map((row, rIdx) =>
          row.map((cellState, cIdx) => (
            <Cell
              key={`${rIdx}-${cIdx}`}
              row={rIdx}
              col={cIdx}
              state={cellState}
              disabled={isWon}
              onAction={onCellClick}
            />
          )),
        )}
      </div>
    </section>
  );
}
