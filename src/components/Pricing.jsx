const Pricing = () => {
  const starterFeatures = ["Access to 10 free tools", "Basic templates", "Community support", "1 project per month"];
  const proFeatures = ["Access to all premium tools", "Unlimited templates", "Priority support", "Unlimited projects", "Cloud sync", "Advanced analytics"];
  const enterpriseFeatures = ["Everything in Pro", "Team collaboration", "Custom integrations", "Dedicated support", "SLA guarantee", "Custom branding"];

  return (
    <section id="pricing" className="bg-white">
      <div className="max-w-[1200px] mx-auto px-4 xl:px-0 py-20 md:py-[120px] flex flex-col gap-10">
        <div className="flex flex-col gap-4 text-center">
          <h2 className="text-[#101727] font-extrabold text-4xl md:text-5xl">Simple, Transparent Pricing</h2>
          <p className="text-[#627382] text-base leading-5">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] gap-y-10">
          {/* Starter */}
          <div className="bg-[#F9FAFC] border-2 border-[#F2F2F2] rounded-2xl p-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-[#101727] font-bold text-2xl">Starter</h3>
              <p className="text-[#627382] text-base leading-5">Perfect for getting started</p>
            </div>
            <p className="text-[#101727] font-bold text-[40px]">
              $0<span className="text-[#627382] font-normal text-xl">/month</span>
            </p>
            <ul className="flex flex-col gap-2 min-h-[160px]">
              {starterFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-[#627382] font-medium text-base leading-5">
                  <img src="/assets/check.svg" alt="check" className="w-5 h-5" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className="mt-auto bg-gradient text-white font-bold text-base rounded-full h-[52px] w-full cursor-pointer">
              Get Started Free
            </button>
          </div>

          {/* Pro */}
          <div className="relative bg-gradient border-2 border-transparent rounded-2xl p-6 flex flex-col gap-6">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FEF3C6] text-[#BB4D00] font-medium text-sm rounded-full px-3 py-1.5 whitespace-nowrap">
              Most Popular
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-white font-bold text-2xl">Pro</h3>
              <p className="text-white/80 text-base leading-5">Best for professionals</p>
            </div>
            <p className="text-white font-bold text-[40px]">
              $29<span className="font-normal text-xl">/month</span>
            </p>
            <ul className="flex flex-col gap-2 min-h-[160px]">
              {proFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-white font-medium text-base leading-5">
                  <img src="/assets/check.svg" alt="check" className="w-5 h-5 brightness-0 invert" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className="mt-auto bg-white rounded-full h-[52px] w-full cursor-pointer">
              <span className="text-gradient font-bold text-base">Start Pro Trial</span>
            </button>
          </div>

          {/* Enterprise */}
          <div className="bg-[#F9FAFC] border-2 border-[#F2F2F2] rounded-2xl p-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-[#101727] font-bold text-2xl">Enterprise</h3>
              <p className="text-[#627382] text-base leading-5">For teams and businesses</p>
            </div>
            <p className="text-[#101727] font-bold text-[40px]">
              $99<span className="text-[#627382] font-normal text-xl">/month</span>
            </p>
            <ul className="flex flex-col gap-2 min-h-[160px]">
              {enterpriseFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-[#627382] font-medium text-base leading-5">
                  <img src="/assets/check.svg" alt="check" className="w-5 h-5" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className="mt-auto bg-gradient text-white font-bold text-base rounded-full h-[52px] w-full cursor-pointer">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
