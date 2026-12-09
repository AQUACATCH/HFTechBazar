import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { UserContextProvider } from './Context/UserContext.jsx'
import { CategoryContextProvider } from './Context/CategoryContext.jsx'
import { ConditionsProvider } from './Context/ConditionsContext.jsx'

createRoot(document.getElementById('root')).render(
  <CategoryContextProvider>
    <ConditionsProvider>
      <UserContextProvider>
        <App />
      </UserContextProvider>
    </ConditionsProvider>
  </CategoryContextProvider>
)
