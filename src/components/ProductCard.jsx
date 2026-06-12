const ProductCard = ( {product} ) => {
  return (
    <div className="product-card bg-white p-4 rounded shadow">
        <img src={product.image} alt="Product 1" className="w-full h-64 object-contain p-4 bg-white rounded mb-4" />
        <h3 className="text-lg mb-2">{product.title}</h3>
        <p className="text-gray-600 mb-4">${product.price}</p>
        <button className="add-to-cart cursor-pointer bg-blue-500 text-white px-4 py-2 rounded">Add to Cart</button>
    </div>
  )
}

export default ProductCard