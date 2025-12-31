"use client";
import SocialShare from "@/components/pages/product/socialShare";
import StarGroup from "@/components/StarGroup";
import { Button } from "@/components/ui/button";
import { extractNumber } from "@/utils/extractNumber";
import { formatPrice } from "@/utils/formatPrice";
import { GitCompareArrows, Heart, Minus, Plus } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

export default function SingleProductDetails({ product }: { product: any }) {
  const [count, setCount] = useState(1);

  const handlePlus = () => {
    if (count == 20) return;
    setCount((prev) => prev + 1);
  };
  const handleMinus = () => {
    if (count == 1) return;
    setCount((prev) => prev - 1);
  };
  const handleInput = (n: string) => {
    const num = extractNumber(n);
    if (num <= 0) {
      setCount(1);
    } else if (num >= 20) {
      setCount(20);
    } else {
      setCount(num);
    }
  };
  return (
    <div className="bg-white rounded-lg px-8 py-20">
      <h1 className="text-2xl font-semibold">{product.title}</h1>
      <StarGroup className="py-6" count={product.ratting} />

      <div className="text-2xl font-semibold flex gap-x-2">
        <del>Tk {formatPrice(product.prev_price)}</del>
        <span className="text-primary">
          Tk {formatPrice(product.current_price * count)}
        </span>
      </div>
      <p className="pt-4 text-black/50">{product.short_description}</p>

      <div className="flex items-center gap-8">
        <div className="flex gap-x-1 py-8">
          <Button
            onClick={handlePlus}
            className="cursor-pointer hover:bg-gray-100 border border-gray-400 bg-gray-100"
          >
            <Plus className="text-gray-400" />
          </Button>
          <input
            value={count}
            onChange={(e) => handleInput(e.target.value)}
            className="border border-black/20 w-12 rounded-md text-center"
            type="text"
          />
          <Button
            onClick={handleMinus}
            className="cursor-pointer  hover:bg-gray-100 border border-gray-400 bg-gray-100"
          >
            <Minus className="text-gray-400" />
          </Button>
        </div>
        <div className="flex gap-2">
          <Button className="bg-primary cursor-pointer button-animate">
            Add to Cart
          </Button>
          <Button className="bg-primary cursor-pointer button-animate">
            Bue now
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-x-2">
        <span>Categories: </span>
        <div>
          {product.categories.map((category: any, index: any) => (
            <React.Fragment key={category.id}>
              <Link className="text-primary cursor-pointer" href={"/"}>
                {" "}
                {category.title}
              </Link>
              {product.categories.length - 1 != index && (
                <span className="px-1">/</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-2 py-6">
          <Button className="bg-primary cursor-pointer button-animate">
            <Heart /> Wishlist
          </Button>
          <Button className="bg-primary cursor-pointer button-animate">
            <GitCompareArrows /> Compare
          </Button>
        </div>
        <SocialShare />
      </div>
    </div>
  );
}
