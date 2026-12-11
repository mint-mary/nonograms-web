import { INTERACTION_MODES } from '../engine';

export function ControlPanel({
  puzzles,
  currentPuzzleId,
  onSelectPuzzle,
  mode,
  onChangeMode,
  onReset,
  isWon,
}) {
  return (
    <header className="control-panel">
      <label className="control-panel__level">
        <span>Рівень:</span>
        <select
          value={currentPuzzleId ?? ''}
          onChange={(e) => onSelectPuzzle(e.target.value)}
        >
          {puzzles.map((puzzle) => (
            <option key={puzzle.id} value={puzzle.id}>
              {puzzle.title}
            </option>
          ))}
        </select>
      </label>

      <div className="control-panel__modes" role="group" aria-label="Режим кліку">
        <button
          type="button"
          aria-pressed={mode === INTERACTION_MODES.FILL}
          onClick={() => onChangeMode(INTERACTION_MODES.FILL)}
        >
          Зафарбувати
        </button>
        <button
          type="button"
          aria-pressed={mode === INTERACTION_MODES.CROSS}
          onClick={() => onChangeMode(INTERACTION_MODES.CROSS)}
        >
          Хрестик
        </button>
      </div>

      <button type="button" onClick={onReset}>
        Скинути поле
      </button>

      {isWon && (
        <div className="control-panel__win" role="status" aria-live="polite">
          Рівень розгадано! Перемога!
        </div>
      )}
    </header>
  );
}
