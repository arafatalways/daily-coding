"use client";
import ProductCartList from "@/components/ProductCartList";
import ActiveOverlay from "@/components/ui/activeOverlay";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const ProductCart = () => {
  const [isActive, setIsActive] = useState(false);
  return (
    <div className="relative">
      <Link
        href={"/"}
        onMouseOver={() => setIsActive(true)}
        className="flex flex-col justify-center items-center"
      >
        <button className="relative cursor-pointer">
          <span className="absolute -top-2.5 -right-1.5 text-white bg-primary rounded-full min-w-4 h-4 flex justify-center items-center">
            0
          </span>
          <ShoppingCart size={22} />
        </button>
        <span className="text-xs hidden lg:block">Cart</span>
      </Link>
      {isActive && <ProductCartList />}
      {<ActiveOverlay onClick={() => setIsActive(false)} isActive={isActive} />}
    </div>
  );
};

export default ProductCart;
