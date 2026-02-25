import React from 'react'
import { StepCounter } from './StepCounter'

export const CounterApp: React.FC = () => {
  // Props configure each StepCounter differently, while state inside StepCounter
  // keeps track of its own changing values over time for that specific instance.

  return (
    <main className="counter-app">
      <h1>Lab 3.1 - Step Counter</h1>
      <p className="counter-app__subtitle">
        Each counter receives its own props and manages its own independent state.
      </p>

      <section className="counter-app__grid">
        <div className="counter-app__panel">
          <h2>Counter A</h2>
          <StepCounter initialValue={0} step={1} />
        </div>

        <div className="counter-app__panel">
          <h2>Counter B</h2>
          <StepCounter initialValue={10} step={5} />
        </div>
      </section>
    </main>
  )
}

