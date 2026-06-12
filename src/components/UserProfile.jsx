// BUG 2a: destructures `name` but App.jsx passes `username` → name is undefined
// BUG 2b: age arrives as a string, so (age + 10) concatenates instead of adds
export default function UserProfile({ name, age }) {
  const ageInTenYears = age + 10

  return (
    <div className="card">
      <span className="bug-label">BUG</span>
      <h2>User Profile</h2>
      <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: '16px' }}>
        Expected: shows name and correct age math. What do you observe?
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={fieldStyle}>
          <span style={labelStyle}>Name</span>
          <span style={valueStyle}>{name ?? <em style={{ color: '#ff4d4f' }}>undefined</em>}</span>
        </div>
        <div style={fieldStyle}>
          <span style={labelStyle}>Current Age</span>
          <span style={valueStyle}>{age}</span>
        </div>
        <div style={fieldStyle}>
          <span style={labelStyle}>Age in 10 years</span>
          <span style={valueStyle}>{ageInTenYears}</span>
        </div>
      </div>
    </div>
  )
}

const fieldStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px 14px',
  background: '#f9f9f9',
  borderRadius: '8px',
}
const labelStyle = { color: '#888', fontSize: '0.9rem' }
const valueStyle = { fontWeight: '600' }
