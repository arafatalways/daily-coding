import SingleProductDetails from "@/components/pages/product/singleProductDetails";
import PageBreadcrumb from "@/components/share/pageBreadcrumb";
import ImageEffect from "@/components/ui/imageEffect";
import { IBreadcrumb } from "@/type/type";

const pages: IBreadcrumb[] = [
  {
    label: "Shop",
    href: "/shop",
  },
  {
    label: "Single Product",
  },
];

const product = {
  id: 1,
  title:
    "Mask stick to your face moisture skin care clay facial natural moisturiser low moq",
  slug: "Mask stick to your face moisture skin care clay facial natural moisturiser low moq",
  ratting: 4,
  prev_price: 2334,
  current_price: 2324,
  short_description:
    "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  long_description:
    "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  categories: [
    {
      id: 1,
      title: "Beauty & Personal Care",
      slug: "Beauty & Personal Care",
    },
    {
      id: 2,
      title: " Personal Care",
      slugP: " Personal Care",
    },
  ],

  galleries: [
    "https://geniusdevs.com/codecanyon/omnimart/core/public/storage/images/1634134755JdFHdb695965a744470b958f17251d4d277ew.jpg",
    "https://geniusdevs.com/codecanyon/omnimart/core/public/storage/images/1634134938VjgHcb62dec2d6a241fc90ce2bb04059684em.jpg",
  ],

  specification: {
    "Product Type": "Velvet elegant sleeveless evening dress",
    Material: "Polyester / Spandex",
    "Lining Material": "Polyester",
    "Fabric Type": "Fleece",
  },
};

export default function SingleProduct() {
  const { long_description, galleries, specification, ...othersProductData } =
    product;
  return (
    <>
      <PageBreadcrumb pages={pages} />
      <div className="bg-[#f3f5f6]">
        <div className="my-container grid lg:grid-cols-2 gap-5 py-10">
          <div>
            <ImageEffect images={galleries} />
          </div>
          <div>
            <SingleProductDetails product={othersProductData} />
          </div>
        </div>
      </div>
    </>
  );
}
