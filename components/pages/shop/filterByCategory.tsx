"use client";
import { ChevronRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

export default function FilterByCategory() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleClick = (text: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("filter_category", text);
    router.push(`?${params.toString()}`);
  };

  return (
    <div>
      <span
        onClick={() => handleClick("Men Clothing")}
        className="text-sm cursor-pointer py-1 gap-x-1 hover:text-primary flex items-center"
      >
        <ChevronRight className="text-gray-500" size={16} />
        Men Clothing
      </span>
      <span
        onClick={() => handleClick("Women Clothing")}
        className="text-sm cursor-pointer py-1 gap-x-1 hover:text-primary flex items-center"
      >
        <ChevronRight className="text-gray-500" size={16} />
        Women Clothing
      </span>
      <span
        onClick={() => handleClick("Electronics")}
        className="text-sm cursor-pointer py-1 gap-x-1 hover:text-primary flex items-center"
      >
        <ChevronRight className="text-gray-500" size={16} />
        Electronics
      </span>
      <span
        onClick={() => handleClick("Vehicles & Accessories")}
        className="text-sm cursor-pointer py-1 gap-x-1 hover:text-primary flex items-center"
      >
        <ChevronRight className="text-gray-500" size={16} />
        Vehicles & Accessories
      </span>
      <span
        onClick={() => handleClick("Beauty & Personal Care")}
        className="text-sm cursor-pointer py-1 gap-x-1 hover:text-primary flex items-center"
      >
        <ChevronRight className="text-gray-500" size={16} />
        Beauty & Personal Care
      </span>
      <span
        onClick={() => handleClick("Web Themes & Templates")}
        className="text-sm cursor-pointer py-1 gap-x-1 hover:text-primary flex items-center"
      >
        <ChevronRight className="text-gray-500" size={16} />
        Web Themes & Templates
      </span>
      <span
        onClick={() => handleClick("Sports & Entertainment")}
        className="text-sm cursor-pointer py-1 gap-x-1 hover:text-primary flex items-center"
      >
        <ChevronRight className="text-gray-500" size={16} />
        Sports & Entertainment
      </span>
      <span
        onClick={() => handleClick("Home & Garden")}
        className="text-sm cursor-pointer py-1 gap-x-1 hover:text-primary flex items-center"
      >
        <ChevronRight className="text-gray-500" size={16} />
        Home & Garden
      </span>
      <span
        onClick={() => handleClick("Medicine & Health Care")}
        className="text-sm cursor-pointer py-1 gap-x-1 hover:text-primary flex items-center"
      >
        <ChevronRight className="text-gray-500" size={16} />
        Medicine & Health Care
      </span>
    </div>
  );
}
