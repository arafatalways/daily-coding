"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChevronDown,
  ChevronRightIcon,
  Funnel,
  LayoutGrid,
  List,
} from "lucide-react";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function TopProductFilter() {
  const [view, setView] = useState("grid");

  const viewHandler = (data: string) => {
    setView(data);
  };
  return (
    <div className="bg-[#f3f5f6]">
      <div className="my-container mx-auto pt-12 pb-4">
        <div className="bg-white p-2.5 rounded-sm">
          <div className="flex gap-4 items-center">
            <DropdownMenu>
              <DropdownMenuTrigger className="border rounded-sm text-sm flex items-center py-2 px-3.5">
                <Funnel size={14} />
                Quick filter
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  {" "}
                  <ChevronRightIcon />
                  All products
                </DropdownMenuItem>

                <DropdownMenuItem>
                  {" "}
                  <ChevronRightIcon />
                  Featured products
                </DropdownMenuItem>
                <DropdownMenuItem>
                  {" "}
                  <ChevronRightIcon />
                  Best sellers
                </DropdownMenuItem>
                <DropdownMenuItem>
                  {" "}
                  <ChevronRightIcon />
                  Top rated
                </DropdownMenuItem>
                <DropdownMenuItem>
                  {" "}
                  <ChevronRightIcon />
                  New Arrival
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="flex gap-2 items-center">
              <span className="text-sm">Sort by:</span>
              <DropdownMenu>
                <DropdownMenuTrigger className="border rounded-sm text-sm flex gap-4 items-center py-2 px-3.5">
                  Low - High Price <ChevronDown size={16} />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem> All products</DropdownMenuItem>

                  <DropdownMenuItem> Low - High Price</DropdownMenuItem>

                  <DropdownMenuItem> High - Low Price</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="ml-auto">
              <ButtonGroup>
                <Button
                  onClick={() => viewHandler("grid")}
                  variant={view == "grid" ? "default" : "outline"}
                >
                  <LayoutGrid />
                </Button>
                <Button
                  onClick={() => viewHandler("list")}
                  variant={view == "list" ? "default" : "outline"}
                >
                  <List />
                </Button>
              </ButtonGroup>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
