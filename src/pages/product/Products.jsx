import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useEffect } from 'react';
import { useCart } from '../../context/Cartcontext';

function Products() {
  const { cart, setCart } = useCart();

  const { data, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await axios.get('https://strapi-store-server.onrender.com/api/products');
      return res.data.data.slice(0, 4);
    }
  });

  useEffect(() => {
    if (data && cart.length === 0) {
      setCart(data.map((p) => ({ ...p, qty: 1 })));
    }
  }, [data]);

  const increase = (id) => {
    setCart((prev) =>
      prev.map((item) => item.id === id ? { ...item, qty: item.qty + 1 } : item)
    );
  };

  const decrease = (id) => {
    setCart((prev) =>
      prev
        .map((item) => item.id === id ? { ...item, qty: item.qty - 1 } : item)
        .filter((item) => item.qty > 0)
    );
  };

  const remove = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.attributes.price * item.qty, 0);

  if (isLoading) return <p className="text-center mt-10">در حال بارگذاری...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">خطا در گرفتن محصولات</p>;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-start justify-center py-10">
      <main className="w-full max-w-3xl">
        <h2 className="text-base font-semibold mb-6">Products</h2>


        {cart.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <h2 className="text-2xl font-semibold text-gray-800">YOUR BAG</h2>
            <p className="text-sm text-gray-500 mt-1">is currently empty</p>
          </div>
        )}


        {cart.length > 0 && (
          <div className="space-y-3">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white rounded-lg p-3 shadow-md"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.attributes.image}
                    alt={item.attributes.title}
                    className="w-12 h-12 object-cover rounded-md border"
                  />
                  <div>
                    <h3 className="font-medium text-sm">{item.attributes.title}</h3>
                    <p className="text-gray-500 text-xs">$ {item.attributes.price}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decrease(item.id)}
                    className="w-7 h-7 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300 text-sm"
                  >-</button>
                  <span className="w-5 text-center text-sm">{item.qty}</span>
                  <button
                    onClick={() => increase(item.id)}
                    className="w-7 h-7 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300 text-sm"
                  >+</button>
                  <button
                    onClick={() => remove(item.id)}
                    className="ml-3"
                  >
                    <img src="/Trash Can.png" alt="remove" className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}


        {cart.length > 0 && (
          <div className="flex justify-between items-center mt-6">
            <h4 className="font-medium text-sm">Total</h4>
            <span className="bg-orange-500 text-white px-3 py-1.5 rounded-md font-semibold text-sm">
              $ {totalPrice.toFixed(2)}
            </span>
          </div>
        )}

``
        {cart.length > 0 && (
          <div className="flex justify-center mt-4">
            <button
              onClick={clearCart}
              className="px-3 py-1.5 border border-gray-400 text-gray-600 rounded text-sm hover:bg-gray-100"
            >
              Clear Cart
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default Products;
