import PublicMainMenu from "@/components/public/MainMenu";
import Navbar from "@/components/public/Navbar";
import { MapPin } from "lucide-react";
import Link from "next/link";

const PublicHeader = () => {
  return (
    <>
      <div className="bg-primary py-2">
        <div className="my-container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <Link className="flex text-white" href="/">
              <MapPin />
              <span>Track Order</span>
            </Link>
            <div className="text-white flex gap-3">
              <a className="border-r pr-2.5" href="tel:01788888888">
                01788888888
              </a>
              <Link href="/">Login</Link>
            </div>
          </div>
        </div>
      </div>
      <PublicMainMenu />
      <Navbar />
    </>
  );
};

export default PublicHeader;
