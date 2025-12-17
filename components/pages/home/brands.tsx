import ProductCard from "@/components/share/productCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

export default function Brands() {
  return (
    <section className="bg-[#f3f5f6]">
      <div className="my-container mx-auto py-4">
        <div className="flex flex-wrap items-center gap-3 border-b-3 border-gray-200 pb-3">
          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-800">
            <span className="relative inline-block">
              Popular Brands
              <span className="absolute left-0 -bottom-2 -mb-1.5 h-[3px] w-full rounded bg-primary"></span>
            </span>
          </h3>
        </div>
      </div>
      <section className="bg-[#f3f5f6]">
        <div className="my-container mx-auto py-5">
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent>
              {Array.from({ length: 5 }).map((_, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                  <div className="p-8 bg-white flex justify-center items-center rounded-lg border hover:border-primary border-transparent hover:scale-97 duration-300">
                    <Image
                      src={
                        "https://geniusdevs.com/codecanyon/omnimart/core/public/storage/images/1632336551yamaha.png"
                      }
                      alt="brand image"
                      width={200}
                      height={100}
                      className="w-[65px]"
                    />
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
  );
}
