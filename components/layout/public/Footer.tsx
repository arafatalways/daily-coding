import {
  ChevronRight,
  Facebook,
  Linkedin,
  MailIcon,
  SearchIcon,
  Twitter,
  Youtube,
} from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const PublicFooter = () => {
  return (
    <>
      <div className="my-container mx-auto pt-16">
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-x-8 mb-18">
          <div className="leading-6 text-gray-500">
            <h4>Get In Touch</h4>
            <span className="block h-1 rounded-[3px] mt-2 mb-5 bg-gray-300">
              <span className="h-1 block w-22 rounded-[3px] bg-primary"></span>
            </span>
            <p>
              <strong>Address:</strong> 514 S. Magnolia St. Orlando, FL 32806,
              USA
            </p>
            <p>
              <strong>Phone:</strong> 453876234
            </p>
            <p>
              <strong>Email:</strong> demoemail123@gmail.com
            </p>
            <p>Saturday-Sunday :: 9:27 PM - 9:27 PM</p>
            <div className="flex gap-x-5 mt-5">
              <Link
                className="w-9 h-9 bg-primary rounded flex justify-center items-center button-animate"
                href={"/"}
              >
                <Facebook className="text-white w-5" />
              </Link>
              <Link
                className="w-9 h-9 bg-primary rounded flex justify-center items-center button-animate"
                href={"/"}
              >
                <Twitter className="text-white w-5" />
              </Link>
              <Link
                className="w-9 h-9 bg-primary rounded flex justify-center items-center button-animate"
                href={"/"}
              >
                <Youtube className="text-white w-5" />
              </Link>
              <Link
                className="w-9 h-9 bg-primary rounded flex justify-center items-center button-animate"
                href={"/"}
              >
                <Linkedin className="text-white w-5" />
              </Link>
            </div>
          </div>

          <div className="leading-6 text-gray-500">
            <h4>Usefull Links</h4>
            <span className="block h-1 rounded-[3px] mt-2 mb-5 bg-gray-300">
              <span className="h-1 block w-22 rounded-[3px] bg-primary"></span>
            </span>
            <p className="flex items-center hover:text-primary cursor-pointer">
              <ChevronRight size={17} />
              Faq
            </p>
            <p className="flex items-center hover:text-primary cursor-pointer">
              <ChevronRight size={17} />
              About Us
            </p>
            <p className="flex items-center hover:text-primary cursor-pointer">
              <ChevronRight size={17} />
              Privacy Policy
            </p>
            <p className="flex items-center hover:text-primary cursor-pointer">
              <ChevronRight size={17} />
              Terms & Service
            </p>
            <p className="flex items-center hover:text-primary cursor-pointer">
              <ChevronRight size={17} />
              Return Policy
            </p>
            <p className="flex items-center hover:text-primary cursor-pointer">
              <ChevronRight size={17} />
              How It Works
            </p>
          </div>
          <div className="leading-6 text-gray-500">
            <h4>Newsletter</h4>
            <span className="block h-1 rounded-[3px] mt-2 mb-5 bg-gray-300">
              <span className="h-1 block w-22 rounded-[3px] bg-primary"></span>
            </span>
            <InputGroup>
              <InputGroupInput placeholder="Your email" />
              <InputGroupAddon>
                <MailIcon />
              </InputGroupAddon>
            </InputGroup>
            <Button className="w-full mt-3 bg-primary cursor-pointer button-animate">
              Subscribe
            </Button>
            <p className="mt-2">
              Subscribe to our Newsletter to receive early discount offers,
              latest news, sales and promo information.{" "}
            </p>
            <Image src={"/cards.png"} alt="image" width={300} height={50} />
          </div>
        </div>
        <p className="text-center border-t py-4">
          OmniMart © All rights reserved.
        </p>
      </div>
    </>
  );
};

export default PublicFooter;
