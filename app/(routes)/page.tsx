import getBillboard from "@/actions/get-billboard";
import getProducts from "@/actions/get-products";
import ProductList from "@/components/product-list";
import Billboard from "@/components/ui/billboard";
import Container from "@/components/ui/container";

export const revalidate = 0;

const HomePage = async () => {
  const products = await getProducts({ isFeatured: true });
  const billboard = await getBillboard("cmx694xpg0004snosy57qmevu");

  return (
    <Container>
      <div className="px-4 lg:px-8 py-5">
        <div className="relative">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-[1px] w-10 bg-orange-500" />
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-500">
              The Eifer Experience
            </p>
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <p className="text-sm sm:text-base text-neutral-500 leading-relaxed max-w-md">
              Welcome to Eifer. Discover thoughtfully selected pieces,
              timeless essentials, and everything that makes your style uniquely yours.
            </p>

            <div className="hidden sm:block h-12 w-px bg-neutral-200" />

            <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-stone-400 whitespace-nowrap">
              Commited — Est. Eifer
            </p>
          </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-[-0.055em] text-neutral-950 leading-[1.05]">
            More than shopping.
            <br />
            <span className="font-light italic font-serif text-neutral-500">
              It&apos;s a statement.
            </span>
          </h1>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <p className="text-sm sm:text-base text-neutral-500 leading-relaxed max-w-md">
              Welcome to Eifer. Discover thoughtfully selected pieces,
              timeless essentials, and everything that makes your style uniquely yours.
            </p>

            <div className="hidden sm:block h-12 w-px bg-neutral-200" />

            <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-neutral-900 whitespace-nowrap">
              Curated for you — Est. Eifer
            </p>
          </div>
        </div>
      </div>
      <div className="space-y-10 pb-10">
        <Billboard
          data={billboard ?? undefined}
        />
        <div className="flex flex-col gap-y-8 px-4 sm:px-6 lg:px-8">
          <ProductList title="Featured Products" items={products} />
        </div>
      </div>
    </Container>
  )
};

export default HomePage;
