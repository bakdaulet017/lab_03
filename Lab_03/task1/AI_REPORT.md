# AI Usage Report – Lab 3.1 (task1)

**Lab:** 3.1 – Step Counter  
**Project folder:** `Lab_03/task1`

## Tool used

- AI assistant in the Cursor editor (React/TypeScript/Vite code generation and explanation).

## Prompts / requests (summary)

- Asked the assistant to:
  - Read the **Lab 3.1** PDF instructions.
  - Create a React project and implement the `StepCounter` and `CounterApp` components.
  - Ensure the solution follows the required props, state, and behaviour from the lab handout.

## How I modified / verified the code

- Reviewed each file generated/edited by the assistant (`main.tsx`, `CounterApp.tsx`, `StepCounter.tsx`, `style.css`).
- Ran the app with `npm run dev` to make sure:
  - Both counters render correctly.
  - Increment / decrement buttons change the count by the configured step.
  - History and operation count update correctly.
  - Reset returns the counter to the initial value and clears history/operations.
- Checked that:
  - Props are used instead of hardcoded values.
  - There are meaningful comments explaining props vs state.

## What I learned

- How to use `useState` to manage multiple pieces of related state in a single component (`count`, `history`, `operationCount`).
- How props and state work together:
  - Props configure each instance from the parent.
  - State keeps track of values that change over time inside each instance.
- How to structure a small React app with a parent component (`CounterApp`) that renders multiple independent child components (`StepCounter`).

