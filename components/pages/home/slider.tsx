import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

const Slider = () => {
  return (
    <>
      <section className="bg-[#f3f5f6]">
        <div className="my-container mx-auto py-5">
          {" "}
          <Carousel className="w-full">
            <CarouselContent>
              {Array.from({ length: 5 }).map((_, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Image
                      src={"/shop.jpg"}
                      alt="image"
                      width={400}
                      height={250}
                      className="w-full h-110 rounded-md"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2" />
            <CarouselNext className="absolute right-4 top-1/2" />
          </Carousel>
        </div>
      </section>
    </>
  );
};

export default Slider;
