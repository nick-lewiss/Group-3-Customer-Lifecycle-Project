import { createContext, useContext, useState } from 'react';

const MembershipContext = createContext(null);

export function MembershipProvider({ children }) {
  const [membership, setMembership] = useState({
    tier: 'pro',
    status: 'trialing',
    trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  });

  return (
    <MembershipContext.Provider value={{ membership, setMembership }}>
      {children}
    </MembershipContext.Provider>
  );
}

export function useMembership() {
  return useContext(MembershipContext);
}