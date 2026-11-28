import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { MembershipProvider } from './context/MembershipContext';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MembershipProvider>
        <App />
      </MembershipProvider>
    </BrowserRouter>
  </StrictMode>
);