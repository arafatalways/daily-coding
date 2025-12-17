import FlashDealItem from "@/components/share/flashDealItem";

export default function FlashDeal() {
  return (
    <>
      <section className="bg-[#f3f5f6]">
        <div className="my-container mx-auto py-4">
          <div className="flex flex-wrap items-center gap-3 border-b-3 border-gray-200 pb-3">
            {/* Title */}
            <h3 className="text-lg font-semibold text-gray-800">
              <span className="relative inline-block">
                Flash Deal
                <span className="absolute left-0 -bottom-2 -mb-1.5 h-[3px] w-full rounded bg-primary"></span>
              </span>
            </h3>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 gap-4 my-container mx-auto py-6">
          <FlashDealItem />
          <FlashDealItem />
        </div>
      </section>
    </>
  );
}
