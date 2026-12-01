import { getPastPuzzles } from '../mock/puzzles';

// No TierGate needed in here: App.jsx already wraps this whole page in one.
export default function Archive() {
  const puzzles = getPastPuzzles();

  return (
    <main>
      <h1>Puzzle archive</h1>
      <ul>
        {puzzles.map((p) => (
          <li key={p.id}>
            {p.date} | {p.type} | {p.question}
          </li>
        ))}
      </ul>
    </main>
  );
}