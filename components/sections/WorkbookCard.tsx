const words = ["hola — hello", "libro — book", "cuaderno — notebook", "diseño — design"];

/** Cover and first page of the Spanish workbook the story starts with. */
export function WorkbookCard() {
  return (
    <div className="rotate-3 overflow-hidden rounded-card border border-line bg-canvas">
      <div className="bg-highlight p-6">
        <p lang="es" className="font-display text-heading uppercase">
          Cuaderno de Español
        </p>
        <p className="text-caption uppercase">Vol. 1 · My own workbook</p>
      </div>
      <ul className="flex flex-col gap-4 px-6 pt-4 pb-8">
        {words.map((word, index) => (
          <li
            key={word}
            className={`border-b border-line pb-2 ${index === words.length - 1 ? "text-accent" : ""}`}
          >
            {word}
          </li>
        ))}
      </ul>
    </div>
  );
}
