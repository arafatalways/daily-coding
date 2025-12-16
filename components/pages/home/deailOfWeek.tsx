import PopulerItemSlider from "@/components/pages/home/populerItemSlider";
import CountDown from "@/components/share/countDown";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

const DealOfWeek = () => {
  return (
    <section className="bg-[#f3f5f6]">
      <div className="my-container mx-auto py-4">
        <div className="flex flex-wrap items-center gap-3 border-b-3 border-gray-200 pb-3">
          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-800">
            <span className="relative inline-block">
              Deals Of The Week
              <span className="absolute left-0 -bottom-2 -mb-1.5 h-[3px] w-full rounded bg-primary"></span>
            </span>
          </h3>

          {/* Countdown */}
          <div className="ml-auto">
            <CountDown
              variation="rounded"
              targetDate={new Date(2025, 11, 15, 8, 0, 0)}
            />
          </div>

          {/* View All */}
          <Link
            href="/"
            className="group flex items-center gap-1 text-sm font-medium text-primary transition hover:text-primary/80"
          >
            View all
            <ChevronRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
      <PopulerItemSlider />
    </section>
  );
};

export default DealOfWeek;
