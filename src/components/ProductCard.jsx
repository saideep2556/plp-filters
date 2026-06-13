import { Link } from 'react-router-dom'

const ProductCard = ( {product} ) => {
  return (
    <Link to={`/product/${product.id}`} className="product-card bg-white p-4 rounded shadow">
        <img src={product.image} alt="Product 1" className="w-full h-64 object-contain p-4 bg-white rounded mb-4" />
        <h3 className="text-lg mb-2">{product.title}</h3>
        <p className="text-gray-600 mb-4">${product.price}</p>
    </Link>
  )
}

export default ProductCard