import React, { useState } from 'react'

type StepCounterProps = {
  initialValue?: number
  step?: number
}

export const StepCounter: React.FC<StepCounterProps> = ({
  initialValue = 0,
  step = 1,
}) => {
  const [count, setCount] = useState<number>(initialValue)
  const [history, setHistory] = useState<number[]>([initialValue])
  const [operationCount, setOperationCount] = useState<number>(0)

  const updateCount = (delta: number) => {
    const nextCount = count + delta

    setCount(nextCount)
    setHistory(prevHistory => [...prevHistory, nextCount])
    setOperationCount(prev => prev + 1)
  }

  const handleIncrement = () => {
    updateCount(step)
  }

  const handleDecrement = () => {
    updateCount(-step)
  }

  const handleReset = () => {
    setCount(initialValue)
    setHistory([initialValue])
    setOperationCount(0)
  }

  const recentHistory = history.slice(-5)

  return (
    <div className="step-counter">
      <h2 className="step-counter__title">Step Counter</h2>
      <p className="step-counter__current">
        Current count: <span className="step-counter__value">{count}</span>
      </p>

      <div className="step-counter__controls">
        <button type="button" onClick={handleDecrement}>
          -{step}
        </button>
        <button type="button" onClick={handleIncrement}>
          +{step}
        </button>
        <button type="button" className="step-counter__reset" onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="step-counter__stats">
        <p>Total operations: {operationCount}</p>
        <p>Last {recentHistory.length} values:</p>
        <ul>
          {recentHistory.map((value, index) => (
            <li key={`${value}-${index}`}>{value}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

