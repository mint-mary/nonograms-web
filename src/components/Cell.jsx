import { CELL_STATES, INTERACTION_MODES } from '../engine';

export function Cell({ row, col, state, onAction, disabled }) {
  const handleLeftClick = () => {
    if (!disabled) onAction(row, col);
  };

  const handleRightClick = (e) => {
    e.preventDefault();
    if (!disabled) onAction(row, col, INTERACTION_MODES.CROSS);
  };

  const labels = {
    [CELL_STATES.EMPTY]: `Клітинка ${row + 1}:${col + 1}, порожня`,
    [CELL_STATES.FILLED]: `Клітинка ${row + 1}:${col + 1}, зафарбована`,
    [CELL_STATES.CROSSED]: `Клітинка ${row + 1}:${col + 1}, хрестик`,
  };

  return (
    <button
      type="button"
      className={`cell cell--${state}`}
      data-state={state}
      aria-label={labels[state] ?? labels[CELL_STATES.EMPTY]}
      aria-pressed={state === CELL_STATES.FILLED}
      disabled={disabled}
      onClick={handleLeftClick}
      onContextMenu={handleRightClick}
    >
      {state === CELL_STATES.CROSSED ? '×' : ''}
    </button>
  );
}
