"use client";

import StarGroup from "@/components/StarGroup";
import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

// Product Type
type Product = {
  id: number;
  title: string;
  images: string[];
  rating: number;
  price: number;
};

const SearchForm = () => {
  const [text, setText] = useState<string>("");
  const [searchItemData, setSearchItemData] = useState<Product[]>([]);

  useEffect(() => {
    const getData = async () => {
      const res = await fetch(
        `https://dummyjson.com/products/search?q=${text}`
      );
      const data = await res.json();
      setSearchItemData(data.products);
    };

    const timer = setTimeout(() => {
      if (text.length > 0) getData();
    }, 1000);

    return () => clearTimeout(timer);
  }, [text]);

  return (
    <div className="flex-1 px-6 ">
      <div className="relative">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border w-full p-2 "
          type="text"
        />

        <button>
          <Search className="absolute opacity-50 top-1/2 right-3 -translate-y-1/2 cursor-pointer hover:text-primary" />
        </button>

        {text.length > 0 && (
          <div className="absolute top-full border w-full flex flex-col justify-between z-4 bg-white">
            <div className="p-4 h-74 overflow-y-scroll">
              {searchItemData.length === 0 && (
                <div className="text-center">No data found.</div>
              )}

              {searchItemData.map((item) => (
                <div className="flex gap-8 mb-3 pb-3 border-b" key={item.id}>
                  <div className="w-24">
                    <Image
                      src={item.images[0]}
                      alt={item.title}
                      width={100}
                      height={100}
                      className="h-full w-auto"
                    />
                  </div>

                  <div>
                    <Link className="hover:text-primary" href={"/"}>
                      {item.title}
                    </Link>

                    <StarGroup count={item.rating} />

                    <p className="font-semibold text-primary">${item.price}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="py-1.5 border-t flex justify-center items-center">
              <Link className="hover:text-primary font-semibold" href={"/"}>
                View all products
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchForm;
