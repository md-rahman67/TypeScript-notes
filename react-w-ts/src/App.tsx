import './App.css'
// import { Cards } from './components/Cards.tsx'
import ProductCard from './components/ProductCard.tsx'

function App() {
  return (
    <>
    <h1>React with TypeScript</h1>
    <ProductCard 
      name="Notebook"
      price={50}
      inStock={true}  
    />

    <ProductCard 
      name="Pen"
      price={10}
      inStock={false}
    />

    <ProductCard 
      name="Bag"
      price={70}
    />
  </>
  )
}

export default App
