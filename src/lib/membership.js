// Order matters: later tiers include everything earlier tiers get.
export const TIERS = ['free', 'plus', 'pro'];
export const STATUSES = ['trialing', 'active', 'past_due', 'canceling', 'free'];

// The cheapest tier that unlocks each feature.
export const FEATURES = {
  todayPuzzle: 'free',
  archive: 'plus',
  hints: 'plus',
  leaderboard: 'pro',
};

// Which perks does this person actually get right now?
export function effectiveTier(membership) {
  if (membership.status === 'trialing') return 'pro'; // trial = Pro
  if (membership.status === 'free') return 'free';
  return membership.tier; // active, past_due (grace period) and canceling keep their perks
}

export function canUse(membership, feature) {
  const have = TIERS.indexOf(effectiveTier(membership));
  const need = TIERS.indexOf(FEATURES[feature]);
  return have >= need;
}