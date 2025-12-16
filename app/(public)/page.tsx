import DeailOfWeek from "@/components/pages/home/deailOfWeek";
import PopulerCategory from "@/components/pages/home/populerCategory";
import Service from "@/components/pages/home/service";
import Slider from "@/components/pages/home/slider";
import OfferCart from "@/components/share/offerCart";

export default function Home() {
  return (
    <>
      <div>
        <Slider />
        <Service />
        <DeailOfWeek />
        <div className="bg-[#f3f5f6] py-4">
          <div className="my-container mx-auto grid grid-cols-3 gap-x-4">
            <OfferCart />
            <OfferCart />
            <OfferCart />
          </div>
        </div>
        <PopulerCategory />
      </div>
    </>
  );
}
