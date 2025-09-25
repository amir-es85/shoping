import { Link } from 'react-router-dom';
import { useCart } from '../../context/Cartcontext';

function Nav() {
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-8">
        
        <div className="flex gap-6 items-center">
          <h3 className="
            font-bold 
            text-2xl 
            bg-gradient-to-r 
            from-[#F97316] 
            to-[#22C55E] 
            bg-clip-text 
            text-transparent 
            hover:scale-105 
            transition-transform 
            duration-200
          ">
            Shopedia
          </h3>
          <Link 
            to="/Products" 
            className="text-gray-700 hover:text-[#F97316] transition-colors duration-200 font-normal"
          >
            Products
          </Link>
        </div>

        <div className="flex gap-6 items-center">
          <Link 
            to="/" 
            className="
              px-3 py-1.5 
              bg-[#22C55E] 
              text-white 
              rounded-md 
              hover:bg-green-500 
              transition-colors 
              duration-200
              text-sm
              font-medium
            "
          >
            Login / Sign In
          </Link>

          <div className="relative">
            <img 
              src="/shopping-cart.png" 
              alt="shopping cart" 
              className="w-6 h-6 hover:scale-110 transition-transform duration-200" 
            />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Nav;
