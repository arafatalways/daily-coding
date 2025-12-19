import TopProductFilter from "@/components/pages/shop/topProductFilter";
import PageBreadcrumb from "@/components/share/pageBreadcrumb";
import { IBreadcrumb } from "@/type/type";

export default function ShopPage() {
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
    </>
  );
}
