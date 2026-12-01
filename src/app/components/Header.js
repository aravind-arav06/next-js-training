import NavLink from "./NavLink";

const Header = () => {
  return (
    <div className="sticky top-0 z-50 border-gray-200 bg-slate-400 text-white">
      <div className="max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-x-4 items-center h-12">
          <NavLink href="/about"> About </NavLink>
          <NavLink href="/products"> Products </NavLink>
          <NavLink href="/routing"> Routing </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Header;
