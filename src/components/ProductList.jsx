import { useState } from 'react'

const ALL_PRODUCTS = [
  { id: 1, name: 'Laptop',     price: 999,  inStock: true  },
  { id: 2, name: 'Mouse',      price: 25,   inStock: true  },
  { id: 3, name: 'Keyboard',   price: 75,   inStock: false },
  { id: 4, name: 'Monitor',    price: 350,  inStock: true  },
  { id: 5, name: 'Webcam',     price: 89,   inStock: false },
]

// BUG 3a: filter shows OUT-OF-STOCK items instead of IN-STOCK items
// BUG 3b: list items use array index as key (unstable — should use product.id)
export default function ProductList() {
  const [showInStock, setShowInStock] = useState(true)

  const filtered = ALL_PRODUCTS.filter((p) => p.inStock === !showInStock)

  return (
    <div className="card">
      <span className="bug-label">BUG</span>
      <h2>Product List</h2>
      <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: '16px' }}>
        Expected: toggle shows in-stock products. What do you observe?
      </p>
      <button
        onClick={() => setShowInStock(!showInStock)}
        style={{ background: '#1890ff', color: '#fff', marginBottom: '14px' }}
      >
        {showInStock ? 'Showing: In Stock' : 'Showing: Out of Stock'}
      </button>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {filtered.map((product, index) => (
          <li key={index} style={itemStyle}>
            <span style={{ fontWeight: '600' }}>{product.name}</span>
            <span style={{ color: '#52c41a', fontWeight: '600' }}>${product.price}</span>
          </li>
        ))}
        {filtered.length === 0 && (
          <li style={{ color: '#aaa', fontStyle: 'italic' }}>No products found.</li>
        )}
      </ul>
    </div>
  )
}

const itemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  padding: '10px 14px',
  background: '#f9f9f9',
  borderRadius: '8px',
}
