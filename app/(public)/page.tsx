import DeailOfWeek from "@/components/pages/home/deailOfWeek";
import Service from "@/components/pages/home/service";
import Slider from "@/components/pages/home/slider";

export default function Home() {
  return (
    <>
      <div>
        <Slider />
        <Service />
        <DeailOfWeek />
      </div>
    </>
  );
}
