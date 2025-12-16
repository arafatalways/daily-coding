import Image from "next/image";

const serviceData = [
  {
    id: 1,
    title: "Free Worldwide Shipping",
    description:
      "Free shipping for all orders over $100 Contrary to popular belie",
    image:
      "https://geniusdevs.com/codecanyon/omnimart/core/public/storage/images/162196463701.png",
  },
  {
    id: 2,
    title: "Money Back Guarantee",
    description: "We return money within 30 days",
    image:
      "https://geniusdevs.com/codecanyon/omnimart/core/public/storage/images/162196467602.png",
  },
  {
    id: 3,
    title: "24/7 Customer Support",
    description: "Friendly 24/7 customer support",
    image:
      "https://geniusdevs.com/codecanyon/omnimart/core/public/storage/images/162196471103.png",
  },
  {
    id: 4,
    title: "Secure Online Payment",
    description: "We posess SSL / Secure Certificate",
    image:
      "https://geniusdevs.com/codecanyon/omnimart/core/public/storage/images/162196474904.png",
  },
];

const Service = () => {
  return (
    <>
      <section className="bg-[#f3f5f6]">
        <div className="my-container mx-auto p-4">
          <div className="grid gap-x-4 lg:grid-cols-4 md:grid-cols-2">
            {serviceData.map((service) => (
              <div
                key={service.id}
                className="flex items-center sm:mb-4 bg-white hover:shadow-md rounded-sm p-2 box-border"
              >
                <div className="flex items-center justify-center w-20">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={40}
                    height={40}
                  />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{service.title}</h4>
                  <p className="text-gray-500 text-sm">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Service;
