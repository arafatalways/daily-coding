"use client";
import ProductCard from "@/components/share/productCard";
import ProductCartList from "@/components/share/productCartList";
import { cn } from "@/lib/utils";
import { useProductPreviewStore } from "@/store/productPreview";

export default function ProductList() {
  const { preview } = useProductPreviewStore();
  return (
    <div
      className={cn(
        "grid gap-4",
        preview === "grid" ? "grid-cols-3" : "grid-cols-1"
      )}
    >
      {Array.from({ length: 6 }).map((_item, index) => (
        <>
          {preview === "grid" ? (
            <ProductCard key={index} />
          ) : (
            <ProductCartList />
          )}{" "}
        </>
      ))}
    </div>
  );
}
