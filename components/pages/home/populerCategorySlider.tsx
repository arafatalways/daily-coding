import ProductCard from "@/components/share/productCard";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const PopulerCategorySlider = ({
  categoryId,
}: {
  categoryId: string | null;
}) => {
  return (
    <>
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
    </>
  );
};

export default PopulerCategorySlider;
