const steps = [
  {
    id: "01",
    title: "Create Account",
    description: "Sign up for free in seconds. No credit card required to get started.",
    icon: "/assets/user.png",
  },
  {
    id: "02",
    title: "Choose Products",
    description: "Browse our catalog and select the tools that fit your needs.",
    icon: "/assets/package.png",
  },
  {
    id: "03",
    title: "Start Creating",
    description: "Download and start using your premium tools immediately.",
    icon: "/assets/rocket.png",
  },
];

const Steps = () => {
  return (
    <section id="features" className="bg-[#F9FAFC]">
      <div className="max-w-[1200px] mx-auto px-4 xl:px-0 py-20 md:py-[120px] flex flex-col gap-10">
        <div className="flex flex-col gap-4 text-center">
          <h2 className="text-[#101727] font-extrabold text-4xl md:text-5xl">Get Started in 3 Steps</h2>
          <p className="text-[#627382] text-base leading-5">
            Start using premium digital tools in minutes, not hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {steps.map((step) => (
            <div
              key={step.id}
              className="relative bg-white border-2 border-[#F1F1F1] rounded-2xl p-6 min-h-[380px] flex flex-col items-center justify-center gap-4 text-center"
            >
              <span className="absolute top-5 right-5 w-10 h-10 rounded-full bg-gradient text-white font-bold text-sm flex items-center justify-center">
                {step.id}
              </span>

              <div className="relative w-[100px] h-[100px] flex items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-gradient opacity-10"></span>
                <img src={step.icon} alt={step.title} className="relative w-[60px] h-[60px]" />
              </div>

              <h3 className="text-[#101727] font-bold text-2xl">{step.title}</h3>
              <p className="text-[#627382] text-base leading-5 max-w-[300px]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;
