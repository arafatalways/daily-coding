import TopProductFilter from "@/components/pages/shop/topProductFilter";
import PageBreadcrumb from "@/components/share/pageBreadcrumb";
import { IBreadcrumb } from "@/type/type";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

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
            <ul>
              <li>
                <Link
                  className="text-sm py-1 gap-x-1 hover:text-primary flex items-center"
                  href={{
                    pathname: "/shop",
                    query: { category: "Men Clothing" },
                  }}
                >
                  <ChevronRight className="text-gray-500" size={16} />
                  Men Clothing
                </Link>
                <Link
                  className="text-sm py-1 gap-x-1 hover:text-primary flex items-center"
                  href={{
                    pathname: "/shop",
                    query: { category: " Women Clothing" },
                  }}
                >
                  <ChevronRight className="text-gray-500" size={16} />
                  Women Clothing
                </Link>
                <Link
                  className="text-sm py-1 gap-x-1 hover:text-primary flex items-center"
                  href={{
                    pathname: "/shop",
                    query: { category: "Electronics" },
                  }}
                >
                  <ChevronRight className="text-gray-500" size={16} />
                  Electronics
                </Link>
                <Link
                  className="text-sm py-1 gap-x-1 hover:text-primary flex items-center"
                  href={{
                    pathname: "/shop",
                    query: { category: "Vehicles & Accessories" },
                  }}
                >
                  <ChevronRight className="text-gray-500" size={16} />
                  Vehicles & Accessories
                </Link>
                <Link
                  className="text-sm py-1 gap-x-1 hover:text-primary flex items-center"
                  href={{
                    pathname: "/shop",
                    query: { category: "Beauty & Personal Care" },
                  }}
                >
                  <ChevronRight className="text-gray-500" size={16} />
                  Beauty & Personal Care
                </Link>
                <Link
                  className="text-sm py-1 gap-x-1 hover:text-primary flex items-center"
                  href={{
                    pathname: "/shop",
                    query: { category: "Web Themes & Templates" },
                  }}
                >
                  <ChevronRight className="text-gray-500" size={16} />
                  Web Themes & Templates
                </Link>
                <Link
                  className="text-sm py-1 gap-x-1 hover:text-primary flex items-center"
                  href={{
                    pathname: "/shop",
                    query: { category: "Sports & Entertainment" },
                  }}
                >
                  <ChevronRight className="text-gray-500" size={16} />
                  Sports & Entertainment
                </Link>
                <Link
                  className="text-sm py-1 gap-x-1 hover:text-primary flex items-center"
                  href={{
                    pathname: "/shop",
                    query: { category: "Home & Garden" },
                  }}
                >
                  <ChevronRight className="text-gray-500" size={16} />
                  Home & Garden
                </Link>
                <Link
                  className="text-sm py-1 gap-x-1 hover:text-primary flex items-center"
                  href={{
                    pathname: "/shop",
                    query: { category: "Medicine & Health Care" },
                  }}
                >
                  <ChevronRight className="text-gray-500" size={16} />
                  Medicine & Health Care
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="col-span-3"></div>
      </div>
    </>
  );
}
