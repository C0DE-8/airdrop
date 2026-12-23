import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { PrivyProvider } from '@privy-io/react-auth'


createRoot(document.getElementById('root')).render(
  <StrictMode>
        <PrivyProvider
      appId="cm4u0dn53013q5x79wk3he55z"
      onSuccess={(user) => console.log(`User ${user.id} logged in!`)}
    >
      <App />
    </PrivyProvider>
  </StrictMode>,
)
