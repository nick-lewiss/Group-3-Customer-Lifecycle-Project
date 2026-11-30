import { useMembership } from './context/MembershipContext';

export default function App() {
  const { membership } = useMembership();
  return <h1>Daily Puzzle: {membership.tier} / {membership.status}</h1>;
}