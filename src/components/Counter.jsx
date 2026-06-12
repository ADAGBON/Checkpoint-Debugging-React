import { useState } from 'react'

// BUG 1a: initial count should be 0, not 10
// BUG 1b: decrement subtracts 2 instead of 1
export default function Counter() {
  const [count, setCount] = useState(10)

  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 2)
  const reset = () => setCount(0)

  return (
    <div className="card">
      <span className="bug-label">BUG</span>
      <h2>Counter</h2>
      <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: '16px' }}>
        Expected: starts at 0, ±1 per click. What do you observe?
      </p>
      <div style={{ fontSize: '3rem', fontWeight: 'bold', textAlign: 'center', margin: '16px 0', color: '#1a1a2e' }}>
        {count}
      </div>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={decrement} style={{ background: '#ff4d4f', color: '#fff' }}>− Decrement</button>
        <button onClick={reset} style={{ background: '#8c8c8c', color: '#fff' }}>Reset</button>
        <button onClick={increment} style={{ background: '#52c41a', color: '#fff' }}>+ Increment</button>
      </div>
    </div>
  )
}
