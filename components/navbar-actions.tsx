
"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ShoppingBag } from "lucide-react";

import Button from "@/components/ui/button";
import useCart from "@/hooks/use-cart";

const NavbarActions = () => {
  const [isMounted, setIsMounted] = useState(false);

  const cart = useCart();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const itemCount = cart.items.length;

  return (
    <div className="ml-auto flex items-center">

      <Button
        onClick={() => window.location.assign("/cart")}
        className="relative flex h-9 w-9 items-center justify-center rounded-full bg-black p-0 text-white sm:hidden"
      >
        <ShoppingBag size={19} strokeWidth={2} />

        {itemCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-white bg-[#E53238] px-1 text-[9px] font-bold text-white">
            {itemCount}
          </span>
        )}
      </Button>

      <Button
        onClick={() => window.location.assign("/cart")}
        className="group relative hidden items-center gap-x-3 overflow-hidden rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm hover:border-gray-300 hover:bg-gray-50 sm:flex"
      >
        <div className="flex flex-col items-start leading-none">
          <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-gray-400">
            Your
          </span>

          <span className="mt-1 text-sm font-bold text-[#000000]">
            Cart
          </span>
        </div>

        <div className="mx-1 h-7 w-px bg-gray-200" />

        <ArrowUpRight
          size={17}
          className="text-gray-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-black"
        />

        <div className="absolute bottom-0 left-0 flex h-[3px] w-full">
          <span className="w-1/4 bg-[#E53238]" />
          <span className="w-1/4 bg-[#0064D2]" />
          <span className="w-1/4 bg-[#F5AF02]" />
          <span className="w-1/4 bg-[#86B817]" />
        </div>

        <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-black">
          <ShoppingBag size={19} strokeWidth={2} />

          {itemCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-white bg-[#E53238] px-1 text-[9px] font-bold text-white">
              {itemCount}
            </span>
          )}
        </div>
      </Button>

    </div>
  );
};

export default NavbarActions;
