# Lab 3.1 – Step Counter (task1)

This project implements the **StepCounter** and **CounterApp** components for Lab 3.1 using **React 18**, **TypeScript**, and **Vite**.

## How to run

1. Open a terminal in the `Lab_03/task1` folder.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the printed local URL in your browser.

## Component structure

- **`CounterApp`**
  - Top-level component rendered from `main.tsx`.
  - Renders two independent `StepCounter` instances:
    - First: `initialValue={0}`, `step={1}`
    - Second: `initialValue={10}`, `step={5}`
  - Contains a short comment explaining how **props** and **state** work together.

- **`StepCounter`**
  - Props:
    - `initialValue?: number` (default `0`)
    - `step?: number` (default `1`)
  - State (via `useState`):
    - `count`: current count value
    - `history`: array of past count values
    - `operationCount`: number of times the user has incremented or decremented
  - Behaviour:
    - **Increment / Decrement** buttons change `count` by `step`, append the new value to `history`, and increment `operationCount`.
    - **Reset** button:
      - Resets `count` back to `initialValue`
      - Clears `history` and re-seeds it with `initialValue`
      - Resets `operationCount` to `0`
  - UI displays:
    - Current count
    - Total operations performed
    - Last 5 values from `history` (or all if fewer than 5)

## Props vs state (summary)

- **Props** are read-only inputs provided by the parent (`CounterApp`) to each `StepCounter` to configure its initial value and step size.
- **State** is owned by each `StepCounter` instance and changes over time when the user interacts with the buttons. Each instance maintains its own independent state even though they share the same component implementation.

