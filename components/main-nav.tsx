
"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { LayoutGrid, Search, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Category } from "@/types";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface MainNavProps {
  data: Category[];
}

const MainNav: React.FC<MainNavProps> = ({ data }) => {
  const pathname = usePathname();

  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const routes = useMemo(
    () =>
      data.map((route) => ({
        href: `/category/${route.id}`,
        label: route.name,
        active: pathname === `/category/${route.id}`,
      })),
    [data, pathname]
  );

  const activeRoute = routes.find((route) => route.active);

  const filteredRoutes = routes.filter((route) =>
    route.label.toLowerCase().includes(search.toLowerCase())
  );

  const visibleRoutes = useMemo(() => {
    const initial = routes.slice(0, 6);

    if (
      activeRoute &&
      !initial.some((route) => route.href === activeRoute.href)
    ) {
      initial[initial.length - 1] = activeRoute;
    }

    return initial;
  }, [routes, activeRoute]);

  const hiddenCount = routes.length - visibleRoutes.length;

  return (
    <nav className="mx-3 flex min-w-0 items-center gap-2 sm:mx-6 sm:gap-4">
      <div className="relative min-w-0 flex-1">
        <div className="flex items-center gap-5 overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden sm:gap-6 lg:gap-8 sm:border-r sm:pr-6">
          {visibleRoutes.map((route) => (
            <a
              key={route.href}
              href={route.href}
              className={cn(
                "relative shrink-0 py-3 text-[13px] font-medium transition-colors sm:text-sm",
                route.active
                  ? "font-bold text-black"
                  : "text-neutral-500 hover:text-black"
              )}
            >
              {route.label}

              {route.active && <span className="" />}
            </a>
          ))}
        </div>

        <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white to-transparent sm:hidden overflow-hidden" />
      </div>

      {routes.length > 5 && (
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Explore all categories"
              className={cn(
                "relative flex shrink-0 items-center justify-center gap-2 rounded-xl border p-2.5 transition-all",
                open
                  ? "border-black bg-black text-white"
                  : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-black"
              )}
            >
              <LayoutGrid className="h-[18px] w-[18px]" />

              <span className="hidden text-xs font-semibold sm:inline">
                Explore
              </span>

              {hiddenCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white">
                  {hiddenCount}
                </span>
              )}
            </button>
          </SheetTrigger>

          <SheetContent
            side="right"
            className="flex w-full flex-col gap-0 p-0 sm:max-w-sm sm:rounded-tl-2xl"
          >
            <SheetHeader className="border-b p-5 text-left">
              <SheetTitle className="text-xl font-bold">
                Explore categories
              </SheetTitle>

              <p className="text-sm text-neutral-500">
                Find exactly what you&apos;re looking for.
              </p>
            </SheetHeader>

            <div className="border-b p-4">
              <div className="flex items-center gap-3 rounded-xl bg-neutral-100 px-3">
                <Search className="h-4 w-4 text-neutral-400" />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search categories..."
                  className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
                />

                {search && (
                  <button
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4 text-neutral-400" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                All categories ({routes.length})
              </p>

              <div className="grid grid-cols-2 gap-2">
                {filteredRoutes.map((route) => (
                  <a
                    key={route.href}
                    href={route.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex min-h-12 items-center justify-between gap-2 rounded-xl border p-3 text-sm transition-colors",
                      route.active
                        ? "border-black bg-neutral-100 font-semibold text-black"
                        : "border-neutral-100 text-neutral-600 hover:border-neutral-300 hover:bg-neutral-50"
                    )}
                  >
                    <span className="truncate">{route.label}</span>

                    {route.active && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-black" />
                    )}
                  </a>
                ))}

                {filteredRoutes.length === 0 && (
                  <p className="col-span-2 py-8 text-center text-sm text-neutral-500">
                    No categories found.
                  </p>
                )}
              </div>
            </div>

            <div className="border-t p-4">
              <p className="text-center text-xs text-neutral-400">
                {routes.length} categories available
              </p>
            </div>
          </SheetContent>
        </Sheet>
      )}
    </nav>
  );
};

export default MainNav;
