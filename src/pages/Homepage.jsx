import { Link } from 'react-router-dom'
const Homepage = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
        
        <p className="text-sm tracking-widest uppercase text-gray-400 mb-4">
          New Collection 2025
        </p>

        <h1 className="text-6xl font-bold tracking-tight text-gray-900 mb-6 leading-tight">
          Everything You Need, In One Place.
        </h1>

        <p className="text-gray-500 text-lg max-w-md mb-10">
          Discover our curated collection of products across fashion, electronics and more.
        </p>

        <Link
          to="/products"
          className="bg-gray-900 text-white px-8 py-4 text-sm tracking-widest uppercase hover:bg-gray-700 transition-colors duration-300"
        >
          Shop Now
        </Link>

        <div className="flex gap-16 mt-20 text-center">
          <div>
            <p className="text-3xl font-bold text-gray-900">20+</p>
            <p className="text-sm text-gray-400 mt-1">Products</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-900">4</p>
            <p className="text-sm text-gray-400 mt-1">Categories</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-900">Free</p>
            <p className="text-sm text-gray-400 mt-1">Shipping</p>
          </div>
        </div>

      </div>
  )
}

export default Homepage