import { ShoppingCart } from "lucide-react";
import Link from "next/link";

const ProductCart = () => {
  return (
    <div>
      <Link href={"/"} className="flex flex-col justify-center items-center">
        <button>
          <ShoppingCart size={22} />
        </button>
        <span className="text-xs">Wishlist</span>
      </Link>
    </div>
  );
};

export default ProductCart;
