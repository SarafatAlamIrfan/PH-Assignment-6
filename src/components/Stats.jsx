const Stats = () => {
  return (
    <section className="bg-gradient">
      <div className="max-w-[1200px] mx-auto px-4 xl:px-0 py-[60px] flex flex-col md:flex-row md:items-start gap-10 md:gap-0">
        <div className="flex-1 flex flex-col gap-3 text-center">
          <h2 className="text-white font-extrabold text-5xl md:text-[60px] leading-none">50K+</h2>
          <p className="text-white/80 font-medium text-xl md:text-2xl">Active Users</p>
        </div>

        <div className="hidden md:block w-[2px] h-20 bg-white/40"></div>

        <div className="flex-1 flex flex-col gap-3 text-center">
          <h2 className="text-white font-extrabold text-5xl md:text-[60px] leading-none">200+</h2>
          <p className="text-white/80 font-medium text-xl md:text-2xl">Premium Tools</p>
        </div>

        <div className="hidden md:block w-[2px] h-20 bg-white/40"></div>

        <div className="flex-1 flex flex-col gap-3 text-center">
          <h2 className="text-white font-extrabold text-5xl md:text-[60px] leading-none">4.9</h2>
          <p className="text-white/80 font-medium text-xl md:text-2xl">Rating</p>
        </div>
      </div>
    </section>
  );
};

export default Stats;
