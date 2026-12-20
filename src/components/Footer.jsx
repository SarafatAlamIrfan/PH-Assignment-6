const Footer = () => {
  return (
    <footer className="bg-[#101727]">
      <div className="max-w-[1200px] mx-auto px-4 xl:px-0 pt-20 md:pt-[120px] pb-[30px] flex flex-col gap-14 md:gap-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:flex lg:justify-between gap-10 lg:gap-4">
          {/* logo and text */}
          <div className="col-span-2 md:col-span-3 lg:w-[350px] flex flex-col gap-4">
            <img src="/assets/logo-white.svg" alt="DigiTools" className="w-[180px] h-10" />
            <p className="text-white/80 text-base leading-6">
              Premium digital tools for creators, professionals, and businesses. Work smarter with our suite of powerful tools.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-medium text-xl leading-7">Product</h4>
            <ul className="flex flex-col gap-4 text-white/80 text-base leading-6">
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#products">Templates</a></li>
              <li><a href="#">Integrations</a></li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-medium text-xl leading-7">Company</h4>
            <ul className="flex flex-col gap-4 text-white/80 text-base leading-6">
              <li><a href="#">About</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-medium text-xl leading-7">Resources</h4>
            <ul className="flex flex-col gap-4 text-white/80 text-base leading-6">
              <li><a href="#">Documentation</a></li>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Community</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-medium text-xl leading-7">Social Links</h4>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <img src="/assets/instagram.svg" alt="Instagram" className="w-10 h-10" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <img src="/assets/facebook.svg" alt="Facebook" className="w-10 h-10" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <img src="/assets/twitter.svg" alt="Twitter" className="w-10 h-10" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E5E7EB]/20 pt-[30px] flex flex-col md:flex-row justify-between items-center gap-4 text-[#FAFAFA]/50 text-base leading-6 text-center">
          <p>© 2026 Digitools. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
