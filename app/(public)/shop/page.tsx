import CommonFilter from "@/components/pages/shop/commonFilter";
import FilterByCategory from "@/components/pages/shop/filterByCategory";
import FilterByPrice from "@/components/pages/shop/filterByPrice";
import TopProductFilter from "@/components/pages/shop/topProductFilter";
import PageBreadcrumb from "@/components/share/pageBreadcrumb";
import { IBreadcrumb } from "@/type/type";
import { ChevronRight } from "lucide-react";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ filter: string }>;
}) {
  const { filter } = await searchParams;

  const pages: IBreadcrumb[] = [
    {
      label: "shop",
      href: "/shop",
    },
  ];

  return (
    <>
      <PageBreadcrumb pages={pages} />
      <TopProductFilter />
      <div className="grid grid-cols-4 my-container mx-auto bg-[#f3f5f6]">
        <div className="col-span-1">
          <div className="bg-white p-3 rounded-sm">
            <h3 className="text-md font-semibold text-gray-800 mb-5">
              <span className="relative inline-block border-b-4 w-full">
                Shop Categories
                <span className="absolute left-0 bottom-0 -mb-1 h-[3px] w-[85] rounded bg-primary"></span>
              </span>
            </h3>
            <FilterByCategory />
          </div>

          <div className="bg-[#f3f5f6] pt-3">
            <div className="bg-white p-3 rounded-sm">
              <h3 className="text-md font-semibold text-gray-800 mb-5">
                <span className="relative inline-block border-b-4 w-full">
                  Filter by Price
                  <span className="absolute left-0 bottom-0 -mb-1 h-[3px] w-[85] rounded bg-primary"></span>
                </span>
              </h3>
              <FilterByPrice />
            </div>
          </div>

          <div className="bg-[#f3f5f6] py-3">
            <div className="bg-white p-3 rounded-sm">
              <h3 className="text-md font-semibold text-gray-800 mb-5">
                <span className="relative inline-block border-b-4 w-full">
                  Filter by Color
                  <span className="absolute left-0 bottom-0 -mb-1 h-[3px] w-[85] rounded bg-primary"></span>
                </span>
              </h3>
              <CommonFilter
                data={["red", "green", "blue", "black"]}
                param_text="filter_by_color"
              />
            </div>
          </div>

          <div className="bg-[#f3f5f6] py-3">
            <div className="bg-white p-3 rounded-sm">
              <h3 className="text-md font-semibold text-gray-800 mb-5">
                <span className="relative inline-block border-b-4 w-full">
                  Filter by size
                  <span className="absolute left-0 bottom-0 -mb-1 h-[3px] w-[85] rounded bg-primary"></span>
                </span>
              </h3>
              <CommonFilter
                data={["M", "L", "XL", "XXL"]}
                param_text="filter_by_size"
              />
            </div>
          </div>

          <div className="bg-[#f3f5f6] py-3">
            <div className="bg-white p-3 rounded-sm">
              <h3 className="text-md font-semibold text-gray-800 mb-5">
                <span className="relative inline-block border-b-4 w-full">
                  Filter by brands
                  <span className="absolute left-0 bottom-0 -mb-1 h-[3px] w-[85] rounded bg-primary"></span>
                </span>
              </h3>
              <CommonFilter
                data={[
                  "Adidas",
                  "Lavie",
                  "Skyart",
                  "Nike",
                  "Samsung",
                  "Yamaha",
                  "H.M",
                  "Loreal",
                  "Ascis",
                ]}
                param_text="filter_by_brands"
              />
            </div>
          </div>
        </div>
        <div className="col-span-3"></div>
      </div>
    </>
  );
}
