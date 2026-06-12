import {useState ,  useEffect} from 'react'
import './styles/App.css'
import MainLayout from './layout/MainLayout'
import ProductGrid from './components/ProductGrid'
import FilterBar from './components/FilterBar'
function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect( () => {
    const fetchProducts = async () => {
      const apiUrl = 'https://fakestoreapi.com/products';
      try {
        const res = await fetch(apiUrl);
        const data = await res.json();
        setProducts(data);
      }
      catch (error) {
        console.log(error)
      }
      finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [])

  const categories = ['all', ...new Set(products.map(p => p.category))]

  const filteredProducts = category === 'all' ? products : products.filter(p => (p.category === category))

  return (
    <MainLayout>
        <div className="heading flex flex-row items-center justify-between m-4 hidden sm:flex">
          <h2 className="text-xl font-bold ">{category} Products</h2>
          <span className="count">{filteredProducts.length} items</span>
        </div>
      <FilterBar categories={categories} cat={category} setCategory={setCategory}/>
      <ProductGrid products = {filteredProducts} loading={loading}/>
    </MainLayout>
  )
}
export default App
