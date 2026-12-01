import { useMembership } from '../context/MembershipContext';
import { TIERS, STATUSES } from '../lib/membership';

export default function DevSwitcher() {
    const { membership, setMembership } = useMembership();
    if (!import.meta.env.DEV) return null;

    return (
        <div style={{ position: 'fixed', bottom: 8, right: 8, padding: 8, 
                      border: '1px dashed gray', background: 'white'}}>
            <strong>DEV ONLY</strong>{' '}
            <select value = {membership.tier}
              onChange={(e) => setMembership({ ...membership, tier: e.target.value})}>
              {TIERS.map((t) => <option key={t}>{t}</option>)}
            </select>{' '}
            <select value={membership.status}
              onChange={(e) => setMembership({ ...membership, status: e.target.value })}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
        </div>
    );
}
