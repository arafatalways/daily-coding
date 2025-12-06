import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ProductCartList = () => {
  return (
    <div className="w-66 mt-3 h-70 z-10 absolute top-full p-1 right-0 border bg-white">
      <div className="p-4 h-65 overflow-y-scroll">
        <div className="flex pb-3 mb-4 border-b relative">
          <div>
            <Image
              src={"https://placehold.co/600x400.png"}
              alt="image"
              width={200}
              height={100}
              className="w-18"
            />
          </div>

          <div className="px-2">
            <Link href={"/"}>
              {" "}
              <p className="hover:text-primary text-[14px]">
                Mini Electric Silico
              </p>{" "}
            </Link>
            <small>1 x $1,362.81</small>
            <X className="w-4 text-primary absolute -top-2 -right-2" />
          </div>
        </div>

        <div className="flex pb-3 mb-4 border-b relative">
          <div className="">
            <Image
              src={"https://placehold.co/600x400.png"}
              alt="image"
              width={200}
              height={100}
              className="w-18"
            />
          </div>

          <div className="px-2">
            <Link href={"/"}>
              {" "}
              <p className="hover:text-primary text-[14px]">
                Mini Electric Silico
              </p>{" "}
            </Link>
            <small>1 x $1,362.81</small>
            <X className="w-4 text-primary absolute -top-2 -right-2" />
          </div>
        </div>

        <div className="flex pb-3 mb-4 border-b relative">
          <div className="">
            <Image
              src={"https://placehold.co/600x400.png"}
              alt="image"
              width={200}
              height={100}
              className="w-18"
            />
          </div>

          <div className="px-2">
            <Link href={"/"}>
              {" "}
              <p className="hover:text-primary text-[14px]">
                Mini Electric Silico
              </p>{" "}
            </Link>
            <small>1 x $1,362.81</small>
            <X className="w-4 text-primary absolute -top-2 -right-2" />
          </div>
        </div>

        <div className="flex pb-3 mb-4 border-b relative">
          <div className="">
            <Image
              src={"https://placehold.co/600x400.png"}
              alt="image"
              width={200}
              height={100}
              className="w-18"
            />
          </div>

          <div className="px-2">
            <Link href={"/"}>
              {" "}
              <p className="hover:text-primary text-[14px]">
                Mini Electric Silico
              </p>{" "}
            </Link>
            <small>1 x $1,362.81</small>
            <X className="w-4 text-primary absolute -top-2 -right-2" />
          </div>
        </div>
        <div>
          <h4>Subtotal: $4,088.43</h4>
          <div className="flex justify-between pt-2">
            <Button>
              <Link href={"/"}>Cart</Link>
            </Button>
            <Button>
              <Link href={"/"}>Checkout</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCartList;
