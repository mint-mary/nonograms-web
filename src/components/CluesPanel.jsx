export function RowClues({ clues }) {
  return (
    <div className="row-clues" aria-label="Підказки рядків">
      {clues.map((rowHints, rowIdx) => (
        <div key={rowIdx} className="row-clues__item">
          {(rowHints.length ? rowHints : [0]).map((num, idx) => (
            <span key={idx}>{num}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function ColClues({ clues }) {
  return (
    <div className="col-clues" aria-label="Підказки стовпців">
      {clues.map((colHints, colIdx) => (
        <div key={colIdx} className="col-clues__item">
          {(colHints.length ? colHints : [0]).map((num, idx) => (
            <span key={idx}>{num}</span>
          ))}
        </div>
      ))}
    </div>
  );
}
