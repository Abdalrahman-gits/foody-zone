import Logo from "./Logo";
import NavList from "./NavList";
import SearchBar from "./SearchBar";

function Header() {
  return (
    <header className="relative z-50 bg-[rgba(50,51,52,1)] pt-8 pb-6 sm:pt-10 md:pt-15">
      <div className="mx-auto px-4 sm:max-w-2xl md:max-w-3xl lg:max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-4 text-stone-100 sm:flex-row">
          <Logo />
          <SearchBar />
        </div>
        <NavList />
      </div>
    </header>
  );
}

export default Header;
