import { FiShoppingBag } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function ShoppingCart({ itemsCartNumber }: { itemsCartNumber: number }) {
  const navigate = useNavigate();
  const handelNavigateToCart = () => {
    navigate("/cart");
  };
  return (
    <button
      type="button"
      onClick={handelNavigateToCart}
      className="relative flex h-11 w-11 items-center justify-center rounded-full text-surface-600 motion-safe:transition-[color,background-color,transform] motion-safe:duration-150 hover:bg-primary-50 hover:text-primary-700 motion-safe:active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
      aria-label={itemsCartNumber > 0 ? `Open cart with ${itemsCartNumber} items` : "Open cart"}
    >
      {itemsCartNumber > 0 && (
        <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-700 px-1 text-[10px] font-bold text-white">
          {itemsCartNumber <= 9 ? itemsCartNumber : "9+"}
        </span>
      )}

      <FiShoppingBag className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}

export default ShoppingCart;
