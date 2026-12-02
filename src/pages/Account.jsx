import { useMembership } from '../context/MembershipContext';
import { effectiveTier } from '../lib/membership';

export default function Account() {
    const { membership, setMembership } = useMembership();
    const msLeft = new Date(membership.trialEndsAt) - new Date();
    const daysLeft = Math.ceil(msLeft / (1000 * 60 * 60 * 24));
   
    function cancel() {
        setMembership({ ...membership, status: 'canceling' });
    }

    function subscribe(newTier) {
        setMembership({ ...membership, tier: newTier, status: 'active' });
    }

    function upgrade() {
        setMembership({ ...membership, tier: 'pro' });
    }

    function downgrade() {
        setMembership({ ...membership, downgradeTo: 'plus' });
    }

    function reactivate() {
        setMembership({ ...membership, status: 'active' });
    }

    return (
        <main>
            <h1>Your account</h1>
            {/* TODO 2: show membership.tier, membership.status,
                and the perks they get right now: effectiveTier(membership) */}
            <p>Tier: {membership.tier}</p>
            <p>Status: {membership.status}</p>
            <p>Perks: {effectiveTier(membership)}</p>

            {/* TODO 3: if the status is 'trialing', show how many days are left */}
            {membership.status === 'trialing' && (
                <p>Days left in trial: {daysLeft}</p>
            )}
            {/* TODO 4: show only the buttons (and messages) that fit the current status */}
            {(membership.status === 'trialing' || membership.status === 'free') && (
    <>
        <button onClick={() => subscribe('plus')}>Subscribe to Plus</button>
        <button onClick={() => subscribe('pro')}>Subscribe to Pro</button>
    </>
)}

{membership.status === 'active' && membership.tier === 'plus' && (
    <>
        <button onClick={upgrade}>Upgrade to Pro</button>
        <button onClick={cancel}>Cancel plan</button>
    </>
)}

{membership.status === 'active' && membership.tier === 'pro' && (
    <>
        <button onClick={downgrade}>Downgrade to Plus</button>
        <button onClick={cancel}>Cancel plan</button>

        {membership.downgradeTo === 'plus' && (
            <p>Switching to Plus at the end of this billing period</p>
        )}
    </>
)}

{membership.status === 'canceling' && (
    <>
        <p>Your plan ends at the end of this billing period</p>
        <button onClick={reactivate}>Reactivate plan</button>
    </>
)}

{membership.status === 'past_due' && (
    <>
        <p style={{ color: 'red' }}>
            Payment failed. Update your card to keep your perks.
        </p>
        <button onClick={cancel}>Cancel plan</button>
    </>
)}
        </main>
    );
}