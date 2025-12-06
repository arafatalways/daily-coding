import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
      <div>
        <Button className="text-center">
          <Link href="/">Home</Link>
        </Button>
      </div>
      <div>{children}</div>
    </div>
  );
};

export default layout;
