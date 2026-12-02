// Fake players for now. Week 2 replacess these with real ones.
const FAKE_LEADERS = [
    { name: 'riddle_raccoon', solved: 41 },
    { name: 'boilermaker42', solved: 37 },
    { name: 'wordnerd', solved: 30 },
    { name: 'logic_lou', solved: 22 },
    { name: 'newbie_nina', solved: 9 },
];
// No TierGate needed in here: App.jsx already wraps this whole page in one.
export default function Leaderboard() {
    return (
        <main>
            <h1>Leaderboard</h1>
            <ol>
                {FAKE_LEADERS.map((player) => (
                    <li key={player.name}>
                        {player.name}: {player.solved} puzzles solved
                    </li>
                ))}
            </ol>
        </main>
    );
}