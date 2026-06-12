# Checkpoint: Debugging React

A sample React application built for practicing debugging with the **React Developer Tools** browser extension. The app contains four components, each with intentional bugs involving state, props, and rendering logic.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher
- [React Developer Tools](https://react.dev/learn/react-developer-tools) browser extension (Chrome or Firefox)

### Installation

```bash
npm install
```

### Run the Dev Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Project Structure

```
src/
├── main.jsx
├── App.jsx
├── index.css
└── components/
    ├── Counter.jsx       # Bug 1 — state issues
    ├── UserProfile.jsx   # Bug 2 — props issues
    ├── ProductList.jsx   # Bug 3 — filter logic + key prop
    └── ShoppingCart.jsx  # Bug 4 — calculation + remove logic
```

---

## The Bugs

Each component is labelled with a red **BUG** badge in the UI. Your task is to use React Developer Tools to identify what is wrong before looking at the source code.

### Bug 1 — Counter (`Counter.jsx`)

| # | Description | Buggy Code | Fix |
|---|-------------|-----------|-----|
| 1a | Counter starts at `10` instead of `0` | `useState(10)` | `useState(0)` |
| 1b | Decrement subtracts `2` instead of `1` | `setCount(count - 2)` | `setCount(count - 1)` |

**How to spot it with DevTools:** Select the `Counter` component in the Components panel. The `count` state value reads `10` on first render. Click Decrement and watch the state skip by 2.

---

### Bug 2 — User Profile (`UserProfile.jsx` + `App.jsx`)

| # | Description | Buggy Code | Fix |
|---|-------------|-----------|-----|
| 2a | Prop name mismatch — parent passes `username`, child reads `name` | `<UserProfile username={...} />` + `{ name }` | Change prop to `name` in `App.jsx` |
| 2b | `age` is passed as a string, so `age + 10` concatenates instead of adding | `age: '28'` | `age: 28` (number) |

**How to spot it with DevTools:** Select `UserProfile` in the Components panel. The props panel shows `username: "Jane Doe"` but no `name` prop — the component is destructuring the wrong key. The `age` prop shows `"28"` in quotes, confirming it is a string.

---

### Bug 3 — Product List (`ProductList.jsx`)

| # | Description | Buggy Code | Fix |
|---|-------------|-----------|-----|
| 3a | Filter is inverted — shows out-of-stock items when "In Stock" is active | `p.inStock === !showInStock` | `p.inStock === showInStock` |
| 3b | Array index used as `key` instead of stable item ID | `key={index}` | `key={product.id}` |

**How to spot it with DevTools:** Toggle the button — the label says "Showing: In Stock" but out-of-stock products appear. In the Components panel, inspect `showInStock` state and trace how it feeds the filter. The console also warns about index-based keys when items are removed or reordered.

---

### Bug 4 — Shopping Cart (`ShoppingCart.jsx`)

| # | Description | Buggy Code | Fix |
|---|-------------|-----------|-----|
| 4a | Total ignores quantity — sums price only | `sum + item.price` | `sum + item.price * item.quantity` |
| 4b | Remove uses `index - 1` offset, deleting the wrong item | `cart.filter((_, i) => i !== index - 1)` | `cart.filter((_, i) => i !== index)` |

**How to spot it with DevTools:** Inspect the `cart` state in the Components panel. With Mouse ($25 × 3) and Keyboard ($75 × 2) in the cart the correct total is $1,224 — the buggy total shows $1,099. Click Remove on the first item and watch which entry disappears from state.

---

## Debugging Workflow

1. Open the app in your browser and install the React Developer Tools extension.
2. Open browser DevTools (`F12`) and switch to the **Components** tab.
3. Click any component in the tree to view its current **props** and **state** on the right.
4. Reproduce unexpected behaviour (wrong number, missing text, wrong items shown).
5. Compare what the props/state panel shows against what the UI should display.
6. Edit the source file to fix the bug, save, and confirm the UI updates correctly.

---

## Fixed Behavior (expected after all bugs are resolved)

| Component | Expected Behavior |
|-----------|------------------|
| Counter | Starts at `0`; increments and decrements by exactly `1` |
| User Profile | Displays "Jane Doe", age 28, and "Age in 10 years: 38" |
| Product List | "In Stock" toggle shows Laptop, Mouse, and Monitor only |
| Shopping Cart | Total shows `$1,224`; Remove deletes the correct item |

---

## Author

**Law_Adagbon** — GoMyCode Frontend Development Track
