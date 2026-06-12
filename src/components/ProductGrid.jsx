import ProductCard from "./ProductCard";
const ProductGrid = ( {products , loading}  ) => {
    console.log(products);
  return (
    <div>
        {loading ? (<div className="flex items-center justify-center mx-auto px-4 py-4 text-2xl tracking-wider">loading....</div>
        ) : (
            <div className="shop-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
                {products.map(product => (
                    <ProductCard key={product.id} product={product}/>
                ))}
            </div>
            )
        
        }
        
    </div>
  )
}

export default ProductGrid