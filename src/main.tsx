import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import RetailOS from './RetailOS.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RetailOS />
  </StrictMode>,
);
