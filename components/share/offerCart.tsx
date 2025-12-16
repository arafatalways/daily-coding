import Image from "next/image";

const OfferCart = () => {
  return (
    <>
      <div className="group flex overflow-hidden gap-x-3 p-3 justify-between bg-white rounded-lg border border-transparent hover:border-primary">
        <div className="flex flex-col justify-center">
          <span className="text-primary font-semibold">50% OFF</span>
          <p className="text-xl font-semibold">Watch</p>
        </div>
        <Image
          className="group-hover:scale-105 origin-left duration-400"
          src={"/watch.jpg"}
          alt="watch"
          width={180}
          height={180}
        />
      </div>
    </>
  );
};

export default OfferCart;
