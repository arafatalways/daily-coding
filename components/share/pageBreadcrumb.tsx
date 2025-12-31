import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";

import { IBreadcrumb } from "@/type/type";
import { House } from "lucide-react";
import React from "react";

export default function PageBreadcrumb({ pages }: { pages: IBreadcrumb[] }) {
  return (
    <>
      <div className="py-4">
        <div className="my-container mx-auto">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink className="flex items-center gap-x-1" href="/">
                  {" "}
                  <House size={14} />
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />

              {pages.map((page, index) => {
                if (index == pages.length - 1) {
                  return (
                    <BreadcrumbItem key={index}>
                      <BreadcrumbPage>{page.label}</BreadcrumbPage>
                    </BreadcrumbItem>
                  );
                }
                return (
                  <React.Fragment key={index}>
                    <BreadcrumbItem>
                      <BreadcrumbLink asChild>
                        <Link href={page.href ? page.href : "/"}>
                          {page.label}
                        </Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                  </React.Fragment>
                );
              })}
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>
    </>
  );
}
