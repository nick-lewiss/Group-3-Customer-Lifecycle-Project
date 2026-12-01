import { useState } from 'react';
import TierGate from '../components/TierGate';
import { getTodaysPuzzle } from '../mock/puzzles';

export default function Today() {
  const puzzle = getTodaysPuzzle();
  const [guess, setGuess] = useState('');
  const [result, setResult] = useState(null);
  const [showHint, setShowHint] = useState(false);

  function handleCheck(e) {
    e.preventDefault();
    setResult(guess.trim().toLowerCase() === puzzle.answer.toLowerCase());
  }

  return (
    <main>
      <h1>Today's puzzle</h1>
      <p>{puzzle.type}: {puzzle.question}</p>

      <form onSubmit={handleCheck}>
        <input value={guess} onChange={(e) => setGuess(e.target.value)} />
        <button type="submit">Check answer</button>
      </form>

      {result === true && <p>Correct!</p>}
      {result === false && <p>Not quite. Try again.</p>}

      <h2>Hint</h2>
      <TierGate feature="hints">
        {showHint ? (
          <p>{puzzle.hint}</p>
        ) : (
          <button onClick={() => setShowHint(true)}>Show hint</button>
        )}
      </TierGate>
    </main>
  );
}