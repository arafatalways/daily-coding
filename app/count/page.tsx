"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";

const Page = () => {
  const [count, setCount] = useState(0);
  return (
    <div className="font-roboto text-2xl font-semibold">
      Lorem ipsum, dolor sit amet consectetur adipisicing elit.
      <p className="font-roboto ">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit.
      </p>
      <img src="/image.jpg" alt="image" width={500} height={500} />
      <Image src="/image.jpg" alt="image" width={500} height={500} />
      <Button onClick={() => setCount(count + 1)}>{count}</Button>
    </div>
  );
};

export default Page;
