import {useState ,  useEffect} from 'react'
import ProductGrid from '../components/ProductGrid'
import FilterBar from '../components/FilterBar'

const Products = () => {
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
    <>  
        <div className="heading flex flex-row items-center justify-between m-4 hidden sm:flex">
           <h2 className="text-xl underline">{category} Products</h2>
           <span className="count">{filteredProducts.length} items</span>
         </div>
        <FilterBar categories={categories} cat={category} setCategory={setCategory}/>
        <ProductGrid products = {filteredProducts} loading={loading}/>
    </>
  )
}

export default Products