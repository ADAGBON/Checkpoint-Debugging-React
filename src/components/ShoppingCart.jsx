import { useState } from 'react'

const INITIAL_CART = [
  { id: 1, name: 'Laptop',   price: 999, quantity: 1 },
  { id: 2, name: 'Mouse',    price: 25,  quantity: 3 },
  { id: 3, name: 'Keyboard', price: 75,  quantity: 2 },
]

// BUG 4: total ignores quantity — should be price * quantity per item
// BUG 4b: removeItem filters by index instead of item id, causing wrong item removal
export default function ShoppingCart() {
  const [cart, setCart] = useState(INITIAL_CART)

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index - 1))
  }

  return (
    <div className="card">
      <span className="bug-label">BUG</span>
      <h2>Shopping Cart</h2>
      <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: '16px' }}>
        Expected: total = sum of (price × qty), remove deletes correct item. What do you observe?
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
        {cart.map((item, index) => (
          <div key={item.id} style={rowStyle}>
            <div>
              <span style={{ fontWeight: '600' }}>{item.name}</span>
              <span style={{ color: '#888', fontSize: '0.85rem', marginLeft: '8px' }}>
                ${item.price} × {item.quantity}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontWeight: '600', color: '#1a1a2e' }}>
                ${item.price * item.quantity}
              </span>
              <button
                onClick={() => removeItem(index)}
                style={{ background: '#ff4d4f', color: '#fff', padding: '4px 10px', fontSize: '0.8rem' }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ borderTop: '2px solid #e0e0e0', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontWeight: '700', fontSize: '1.1rem' }}>Total</span>
        <span style={{ fontWeight: '700', fontSize: '1.2rem', color: '#52c41a' }}>${total}</span>
      </div>
    </div>
  )
}

const rowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px 14px',
  background: '#f9f9f9',
  borderRadius: '8px',
}
