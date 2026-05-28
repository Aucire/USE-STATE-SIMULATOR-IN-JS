# useState Simulation in Vanilla JavaScript

A from-scratch simulation of React's `useState` hook built with pure JavaScript.

---

## What It Does

This project recreates how `useState` works under the hood using:

- A **`states[]` array** to store all state values
- A **`cursor`** to track which state slot belongs to which `useState` call
- A **`render()` function** that resets the cursor and re-runs the component on every state update

---

## How to Run

```bash
node useState-simulation.js
```

Expected output:

```
Name: JAMES | Count: 0
Name: JAMES | Count: 10
Name: JAMES | Count: 250
Name: OSIRE | Count: 250
```

---

## How It Works

### 1. `states[]` — The Memory

```js
const states = [];
```

Every `useState` call owns one slot in this array. The value at that slot persists across re-renders, just like React preserves state between renders.

### 2. `cursor` — The Slot Tracker

```js
let cursor = 0;
```

Every time `useState` is called, `cursor` tells it which slot in `states[]` to read from and write to. After each call, cursor increments so the next `useState` gets a fresh slot.

### 3. `cursor = 0` on Every Render

```js
function render() {
  cursor = 0; // reset before every render
  Counter();
}
```

Before every re-render, cursor resets to `0` so each `useState` call maps back to its correct slot in the same order.

---

## Code Structure

```
useState-simulation.js
│
├── states[]         → stores all state values
├── cursor           → tracks current useState slot
├── useState()       → the hook simulation
├── Counter()        → example component using the hook
└── render()         → triggers a re-render
```

---

## Key Concepts Demonstrated

| Concept | How it's shown |
|---|---|
| State persistence | `states[]` retains values across renders |
| Multiple states | Each `useState` call gets its own cursor slot |
| Re-rendering | `setState` updates state then calls `render()` |
| Cursor ordering | `cursor = 0` reset ensures correct slot mapping |

---


## Author

Built as a learning exercise to understand React internals through vanilla JavaScript.