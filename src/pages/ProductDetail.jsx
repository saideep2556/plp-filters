import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const ProductDetail = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const { id } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      const url = `https://fakestoreapi.com/products/${id}`;

      try {
        const res = await fetch(url);
        const data = await res.json();
        setProduct(data);
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="container mx-auto px-6 py-6 text-sm text-gray-500">
        <Link to="/" className="hover:text-black">
          Home
        </Link>

        <span className="mx-2">/</span>

        <Link to="/" className="hover:text-black">
          Shop
        </Link>

        <span className="mx-2">/</span>

        <span>{product.category}</span>
      </div>

      {/* Product Section */}
      <div className="container mx-auto px-6 pb-12">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Product Image */}
          <div className="bg-white rounded-2xl shadow-md p-8">
            <div className="h-[500px] flex items-center justify-center">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-full max-w-full object-contain hover:scale-105 transition duration-300"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col gap-5">
            <p className="uppercase tracking-widest text-sm text-gray-500">
              {product.category}
            </p>

            <h1 className="text-4xl font-bold leading-tight">
              {product.title}
            </h1>

            <div className="flex items-center gap-3">
              <span className="text-3xl font-semibold text-green-600">
                ₹{Math.round(product.price * 85).toLocaleString()}
              </span>
            </div>

            <p className="text-gray-600 leading-7">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-4 mt-4">
              <button className="bg-black text-white px-8 py-3 rounded-lg hover:opacity-90 transition cursor-pointer">
                Add to Bag
              </button>

              <a
                href={`https://wa.me/${import.meta.env.VITE_WA_NUMBER}?text=${encodeURIComponent(
                  `Hi, I'm interested in: ${product.title} (₹${Math.round(
                    product.price * 85
                  ).toLocaleString()})`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-black px-8 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                Enquire on WhatsApp ↗
              </a>
            </div>

            <div className="mt-6 border-t pt-6 space-y-2 text-sm text-gray-500">
              <p>✓ Free shipping across India</p>
              <p>✓ WhatsApp payment accepted</p>
              <p>✓ Genuine product guaranteed</p>
            </div>

            {product.rating && (
              <div className="mt-4">
                <p className="font-medium">
                  ⭐ {product.rating.rate} / 5
                </p>
                <p className="text-sm text-gray-500">
                  {product.rating.count} reviews
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;