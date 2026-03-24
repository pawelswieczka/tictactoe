import { useState } from "react";

// ─────────────────────────────────────────────
// STAŁA: wszystkie kombinacje wygrywające
// (3 w rzędzie poziomo, pionowo lub po skosie)
// ─────────────────────────────────────────────
const WINNING_LINES = [
  [0, 1, 2], // górny rząd
  [3, 4, 5], // środkowy rząd
  [6, 7, 8], // dolny rząd
  [0, 3, 6], // lewa kolumna
  [1, 4, 7], // środkowa kolumna
  [2, 5, 8], // prawa kolumna
  [0, 4, 8], // skos lewy→prawy
  [2, 4, 6], // skos prawy→lewy
];

// ─────────────────────────────────────────────
// FUNKCJA POMOCNICZA: sprawdza czy ktoś wygrał
// Zwraca "X", "O" lub null (brak zwycięzcy)
// ─────────────────────────────────────────────
function checkWinner(squares) {
  for (const [a, b, c] of WINNING_LINES) {
    if (
      squares[a] &&                   // pole a nie jest puste
      squares[a] === squares[b] &&    // a i b mają ten sam symbol
      squares[a] === squares[c]       // a i c mają ten sam symbol
    ) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null; // nikt jeszcze nie wygrał
}

// ─────────────────────────────────────────────
// KOMPONENT: pojedyncze pole planszy
// Props:
//   value   – "X", "O" lub null
//   onClick – co zrobić po kliknięciu
//   highlight – czy to pole jest częścią wygrywającej linii
// ─────────────────────────────────────────────
function Square({ value, onClick, highlight }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 110,
        height: 110,
        fontSize: 52,
        fontFamily: "'Courier New', monospace",
        fontWeight: "bold",
        cursor: value ? "default" : "pointer",  // kursor zmienia się gdy pole zajęte
        background: highlight ? "#fef08a" : "#fff",
        border: "3px solid #1e293b",
        borderRadius: 12,
        color: value === "X" ? "#ef4444" : "#3b82f6",
        transition: "background 0.2s, transform 0.1s",
        transform: highlight ? "scale(1.08)" : "scale(1)",
        boxShadow: highlight ? "0 0 0 4px #facc15" : "0 2px 8px #0001",
      }}
    >
      {value}
    </button>
  );
}

// ─────────────────────────────────────────────
// KOMPONENT GŁÓWNY: cała gra
// ─────────────────────────────────────────────
export default function TicTacToe() {
  // Stan planszy: tablica 9 pól, każde null / "X" / "O"
  const [squares, setSquares] = useState(Array(9).fill(null));

  // Czyja tura? true = X, false = O
  const [xIsNext, setXIsNext] = useState(true);

  // ── Obliczenia na podstawie stanu ──────────
  const result = checkWinner(squares);          // null lub { winner, line }
  const winner = result?.winner;                // "X", "O" lub undefined
  const winLine = result?.line ?? [];           // np. [0,1,2]
  const isDraw = !winner && squares.every(Boolean); // brak zwycięzcy i brak pustych pól

  // ── Co wyświetlić w nagłówku ───────────────
  let status;
  if (winner) {
    status = `Wygrał: ${winner} 🎉`;
  } else if (isDraw) {
    status = "Remis! 🤝";
  } else {
    status = `Ruch gracza: ${xIsNext ? "X" : "O"}`;
  }

  // ── Obsługa kliknięcia w pole ─────────────
  function handleClick(index) {
    // Ignoruj kliknięcie jeśli:
    // – pole jest już zajęte
    // – gra się skończyła
    if (squares[index] || winner || isDraw) return;

    // Tworzymy KOPIĘ tablicy (nie mutujemy stanu bezpośrednio!)
    const newSquares = squares.slice();

    // Wstawiamy symbol aktualnego gracza
    newSquares[index] = xIsNext ? "X" : "O";

    // Aktualizujemy stan → React przerenderuje komponent
    setSquares(newSquares);
    setXIsNext(!xIsNext); // zmiana tury
  }

  // ── Reset gry ─────────────────────────────
  function handleReset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  // ── Renderowanie ──────────────────────────
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#f1f5f9",
        fontFamily: "'Courier New', monospace",
      }}
    >
      <h1 style={{ fontSize: 36, marginBottom: 8, letterSpacing: 2, color: "#1e293b" }}>
        KÓŁKO I KRZYŻYK
      </h1>

      {/* Pasek statusu */}
      <p
        style={{
          fontSize: 22,
          marginBottom: 24,
          color: winner ? "#16a34a" : isDraw ? "#b45309" : "#334155",
          fontWeight: "bold",
          minHeight: 32,
        }}
      >
        {status}
      </p>

      {/* Plansza 3×3 – CSS Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 110px)",
          gap: 10,
          marginBottom: 28,
        }}
      >
        {squares.map((value, index) => (
          <Square
            key={index}
            value={value}
            onClick={() => handleClick(index)}
            highlight={winLine.includes(index)} // podświetl wygrywającą linię
          />
        ))}
      </div>

      {/* Przycisk nowej gry */}
      <button
        onClick={handleReset}
        style={{
          padding: "12px 36px",
          fontSize: 18,
          fontFamily: "'Courier New', monospace",
          fontWeight: "bold",
          background: "#1e293b",
          color: "#fff",
          border: "none",
          borderRadius: 10,
          cursor: "pointer",
          letterSpacing: 1,
          transition: "background 0.2s",
        }}
        onMouseOver={(e) => (e.target.style.background = "#334155")}
        onMouseOut={(e) => (e.target.style.background = "#1e293b")}
      >
        Nowa gra
      </button>

      {/* Legenda */}
      <p style={{ marginTop: 32, color: "#94a3b8", fontSize: 14 }}>
        <span style={{ color: "#ef4444", fontWeight: "bold" }}>X</span> zaczyna •{" "}
        gracze klikają naprzemiennie
      </p>
    </div>
  );
}
