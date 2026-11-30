import { useMembership } from '../context/MembershipContext';
import { canUse, FEATURES } from '../lib/membership';

export default function TierGate({ feature, children }) {
    const { membership } = useMembership();
    if (canUse(membership, feature)) return children;

    const needed = FEATURES[feature] === 'pro' ? 'Pro' : 'Plus';
    return (
        <div className="locked">
        <p>This feature needs {needed}.</p>
        <button onClick={() => alert('Real upgrades arrive in Week 4')}>
            Upgrade to {needed}  
        </button>
        </div>
    );
}