"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChevronDown,
  ChevronRightIcon,
  Funnel,
  LayoutGrid,
  List,
} from "lucide-react";
import { ButtonGroup } from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import { useProductPreviewStore } from "@/store/productPreview";

export default function TopProductFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleFilter = (text: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (text == "All Products") {
      params.delete("filter");
    } else {
      params.set("filter", text);
    }
    router.push(`?${params.toString()}`);
  };

  const handlePriceSort = (text: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (text == "Default") {
      params.delete("price_sort");
    } else {
      params.set("price_sort", text);
    }
    router.push(`?${params.toString()}`);
  };

  const { preview, setPreview } = useProductPreviewStore();
  const viewHandler = (data: "grid" | "list") => {
    setPreview(data);
  };
  return (
    <div className="bg-[#f3f5f6]">
      <div className="my-container mx-auto pt-12 pb-4">
        <div className="bg-white p-2.5 rounded-sm">
          <div className="flex gap-4 items-center">
            <DropdownMenu>
              <DropdownMenuTrigger className="border rounded-sm text-sm flex items-center py-2 px-3.5">
                <Funnel size={14} />
                Quick filter
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => handleFilter("All Products")}>
                  {" "}
                  <ChevronRightIcon />
                  All Products
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => handleFilter("Featured products")}
                >
                  {" "}
                  <ChevronRightIcon />
                  Featured products
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleFilter("Best sellers")}>
                  {" "}
                  <ChevronRightIcon />
                  Best sellers
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleFilter("Top rated")}>
                  {" "}
                  <ChevronRightIcon />
                  Top rated
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleFilter("New Arrival")}>
                  {" "}
                  <ChevronRightIcon />
                  New Arrival
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="flex gap-2 items-center">
              <span className="text-sm">Sort by:</span>
              <DropdownMenu>
                <DropdownMenuTrigger className="border rounded-sm text-sm flex gap-4 items-center py-2 px-3.5">
                  All products <ChevronDown size={16} />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => handlePriceSort("Default")}>
                    Default{" "}
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => handlePriceSort("Low - High Price")}
                  >
                    {" "}
                    Low - High Price
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => handlePriceSort("High - Low Price")}
                  >
                    {" "}
                    High - Low Price
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="ml-auto">
              <ButtonGroup>
                <Button
                  onClick={() => viewHandler("grid")}
                  variant={preview == "grid" ? "default" : "outline"}
                >
                  <LayoutGrid />
                </Button>
                <Button
                  onClick={() => viewHandler("list")}
                  variant={preview == "list" ? "default" : "outline"}
                >
                  <List />
                </Button>
              </ButtonGroup>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
