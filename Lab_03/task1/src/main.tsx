import React from 'react'
import ReactDOM from 'react-dom/client'
import './style.css'
import { CounterApp } from './CounterApp'

const rootElement = document.getElementById('app')

if (!rootElement) {
  throw new Error('Root element with id \"app\" not found')
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <CounterApp />
  </React.StrictMode>,
)

