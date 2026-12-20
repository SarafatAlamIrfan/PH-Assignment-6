const CallToAction = () => {
  return (
    <section className="bg-gradient">
      <div className="max-w-[1200px] mx-auto px-4 xl:px-0 py-20 md:py-[120px] flex flex-col items-center gap-10 text-center">
        <div className="flex flex-col gap-4">
          <h2 className="text-white font-extrabold text-3xl md:text-[40px] leading-tight">
            Ready to Transform Your Workflow?
          </h2>
          <p className="text-white/90 text-base leading-6 max-w-[560px] mx-auto">
            Join thousands of professionals who are already using Digitools to work smarter. Start your free trial today.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#products" className="bg-white rounded-full h-[52px] px-4 min-w-[163px] flex items-center justify-center">
              <span className="text-gradient font-semibold text-base">Explore Products</span>
            </a>
            <a href="#pricing" className="border border-white text-white font-semibold text-base rounded-full h-[52px] px-4 min-w-[163px] flex items-center justify-center">
              View Pricing
            </a>
          </div>
          <p className="text-white/80 text-base leading-5">
            14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
