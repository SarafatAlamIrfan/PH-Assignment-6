const Navbar = ({ cartCount }) => {
  const links = (
    <>
      <li><a href="#products">Products</a></li>
      <li><a href="#features">Features</a></li>
      <li><a href="#pricing">Pricing</a></li>
      <li><a href="#testimonials">Testimonials</a></li>
      <li><a href="#faq">FAQ</a></li>
    </>
  );

  return (
    <nav className="bg-white border-b border-[#F2F2F2]">
      <div className="max-w-[1200px] mx-auto px-4 xl:px-0 py-4 flex items-center justify-between gap-6">
        {/* left: menu button (mobile) + logo */}
        <div className="flex items-center gap-2">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-sm px-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>
            <ul tabIndex={0} className="menu dropdown-content bg-white rounded-box z-10 mt-3 w-52 p-2 shadow font-semibold text-base">
              {links}
            </ul>
          </div>
          <a href="#">
            <img src="/assets/logo.svg" alt="DigiTools" className="w-[130px] md:w-[180px] h-auto" />
          </a>
        </div>

        {/* middle: menu links */}
        <ul className="hidden lg:flex items-center gap-8 font-semibold text-base text-[#101727]/90">
          {links}
        </ul>

        {/* right: cart, login, get started */}
        <div className="flex items-center gap-4">
          <div className="relative cursor-pointer">
            <img src="/assets/cart.svg" alt="Cart" className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-3 -right-3 bg-gradient text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <a href="#" className="hidden sm:block font-semibold text-base text-[#101727]/90">Login</a>
          <button className="bg-gradient text-white font-semibold text-base rounded-full h-11 px-4 cursor-pointer whitespace-nowrap">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
