import SingleProductDetails from "@/components/pages/product/singleProductDetails";
import PageBreadcrumb from "@/components/share/pageBreadcrumb";
import ImageEffect from "@/components/ui/imageEffect";
import { IBreadcrumb } from "@/type/type";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ProductCard from "@/components/share/productCard";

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
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda adipisci excepturi aliquid. Autem, itaque eveniet explicabo, ab id adipisci corporis quis quasi sequi expedita quaerat obcaecati dolor. Voluptatum perferendis incidunt ipsam eaque consequuntur, voluptates earum nostrum, vel voluptatibus ipsa adipisci ea nemo facere voluptatem, repudiandae est dolores inventore temporibus aspernatur architecto itaque vitae quasi. Cupiditate adipisci magni saepe ipsum, quia excepturi explicabo, voluptas fugiat sequi ad porro illum dolor voluptate. Accusantium voluptatum placeat alias! Numquam voluptate iusto fugiat perspiciatis tempora id distinctio, mollitia nesciunt quaerat commodi quia eum, consequatur veritatis ad natus sed. Error illo iure autem ratione voluptas consequatur amet qui debitis corporis voluptate libero quasi, fugit impedit velit ea dolorem? Accusantium maiores in voluptatem ut nihil vel sapiente.",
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
      <div className="my-container mx-auto py-8 bg-[#f3f5f6]">
        <Tabs defaultValue="account" className="w-full">
          <TabsList className="mx-auto">
            <TabsTrigger
              className="p-6 cursor-pointer data-[state=active]:bg-primary
              data-[state=active]:text-primary-foreground"
              value="account"
            >
              Description
            </TabsTrigger>
            <TabsTrigger
              className="p-6 cursor-pointer data-[state=active]:bg-primary
              data-[state=active]:text-primary-foreground"
              value="password"
            >
              Specification
            </TabsTrigger>
          </TabsList>
          <TabsContent
            className="bg-white mt-2 p-6 rounded-2xl"
            value="account"
          >
            {long_description}
          </TabsContent>
          <TabsContent value="password">
            <div className="grid grid-cols-1 bg-white mt-2 p-6 rounded-2xl">
              <div className="grid grid-cols-2 bg-gray-200 px-2 border-t border-l border-r border-b py-2">
                <span className="font-medium">Specification</span>
                <span className="font-medium">Description</span>
              </div>
              {Object.entries(specification).map(([key, value]) => (
                <div className="grid grid-cols-2 px-2 border-l border-r border-b py-2">
                  <span>{key} : </span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
      <div>
        <section className="bg-[#f3f5f6] py-4">
          <div className="my-container mx-auto py-4">
            <div className="flex flex-wrap items-center gap-3 border-b-3 border-gray-200 pb-3">
              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-800">
                <span className="relative inline-block">
                  Related Products
                  <span className="absolute left-0 -bottom-2 -mb-1.5 h-[3px] w-full rounded bg-primary"></span>
                </span>
              </h3>
            </div>
          </div>
          <section className="bg-[#f3f5f6]">
            <div className="my-container mx-auto">
              <Carousel
                opts={{
                  align: "start",
                }}
                className="w-full"
              >
                <CarouselContent>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <CarouselItem
                      key={index}
                      className="md:basis-1/2 lg:basis-1/4"
                    >
                      <div className="p-1">
                        <ProductCard />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="absolute top-1/2 -left-2.5" />
                <CarouselNext className="absolute top-1/2 -right-2.5" />
              </Carousel>
            </div>
          </section>
        </section>
      </div>
    </>
  );
}
