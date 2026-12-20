const Banner = () => {
  return (
    <section className="bg-white">
      <div className="max-w-[1200px] mx-auto px-4 xl:px-0 py-[60px] flex flex-col lg:flex-row items-center justify-between gap-[60px]">
        {/* left side text */}
        <div className="w-full lg:w-[640px] flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="w-fit flex items-center gap-[5px] bg-[#E1E7FF] rounded-full px-4 py-2">
              <span className="relative w-4 h-4 flex items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-gradient opacity-20"></span>
                <span className="absolute w-3 h-3 rounded-full bg-gradient opacity-40"></span>
                <span className="relative w-1.5 h-1.5 rounded-full bg-gradient"></span>
              </span>
              <span className="text-gradient font-medium text-sm md:text-base">New: AI-Powered Tools Available</span>
            </div>

            <h1 className="text-[#101727]/90 font-extrabold text-[44px] leading-[52px] md:text-[72px] md:leading-[84px]">
              Supercharge Your <br className="hidden md:block" />
              Digital Workflow
            </h1>

            <p className="text-[#627382] text-base md:text-lg leading-7">
              Access premium AI tools, design assets, templates, and productivity
              software—all in one place. Start creating faster today.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a href="#products" className="bg-gradient text-white font-bold text-base rounded-full h-[52px] px-4 flex items-center">
              Explore Products
            </a>
            <div className="bg-gradient p-[1px] rounded-full">
              <button className="bg-white rounded-full h-[50px] px-4 flex items-center gap-2.5 cursor-pointer">
                <img src="/assets/Play.png" alt="Play" className="w-5 h-5" />
                <span className="text-gradient font-bold text-base">Watch Demo</span>
              </button>
            </div>
          </div>
        </div>

        {/* right side image */}
        <div className="w-full max-w-[500px]">
          <img src="/assets/banner.png" alt="Digital tools on a touch screen" className="w-full h-auto rounded-lg" />
        </div>
      </div>
    </section>
  );
};

export default Banner;
