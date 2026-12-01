import { Routes, Route, Link } from 'react-router';
import TierGate from './components/TierGate';
import DevSwitcher from './components/DevSwitcher';
import Today from './pages/Today';
import Archive from './pages/Archive';
import Leaderboard from './pages/Leaderboard';
import Account from './pages/Account';

export default function App() {
    return (
        <>
            <nav>
                <Link to="/">Today</Link> | <Link to="/archive">Archive</Link> |{' '}
                <Link to="/leaderboard">Leaderboard</Link> | <Link to="/account">Account</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Today />} />
                <Route path="/archive" element={<TierGate feature="archive"><Archive /></TierGate>} />
                <Route path="/leaderboard" element={<TierGate feature="leaderboard"><Leaderboard /></TierGate>} />
                <Route path="/account" element={<Account />} />
            </Routes>

            <DevSwitcher />
        </>
   );
}