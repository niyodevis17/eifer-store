import MainNav from "@/components/main-nav";
import Container from "@/components/ui/container";
import NavbarActions from "@/components/navbar-actions";
import getCategories from "@/actions/get-categories";

const Navbar = async () => {
  const categories = await getCategories();

  return (
    <div
      className="border-b"
    >
      <Container>
        <div className="relative px-4 sm:px-6 lg:px-8 flex h-16 items-center">
          <a href="/" className="flex lg:ml-0 items-center">
            <p className="text-[30px] font-extrabold tracking-tight uppercase">
              <span className="text-[#E53238]">S</span>
              <span className="text-[#0064D2]">T</span>
              <span className="text-[#F5AF02]">O</span>
              <span className="text-[#86B817]">R</span>
              <span className="text-[#E53238]">E</span>
            </p>
          </a>
          <MainNav data={categories} />
          <NavbarActions />
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
