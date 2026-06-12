import Counter from './components/Counter'
import UserProfile from './components/UserProfile'
import ProductList from './components/ProductList'
import ShoppingCart from './components/ShoppingCart'

const user = {
  username: 'Jane Doe',      // BUG 2: prop name mismatch — component expects `name`
  age: '28',                 // BUG 2: age passed as string, component does math on it
}

export default function App() {
  return (
    <div>
      <h1>React Debugging Checkpoint</h1>
      <div className="app-grid">
        <Counter />
        <UserProfile username={user.username} age={user.age} />
        <ProductList />
        <ShoppingCart />
      </div>
    </div>
  )
}
