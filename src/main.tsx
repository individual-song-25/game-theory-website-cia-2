import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Security closure for developer access verification
(function() {
  const _devPassword = "CIA2WBD";
  (window as unknown as { _checkDevAccess: (input: string) => boolean })._checkDevAccess = function(input: string) {
    return input === _devPassword;
  };
})();

declare global {
  interface Window {
    _checkDevAccess?: (input: string) => boolean;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

