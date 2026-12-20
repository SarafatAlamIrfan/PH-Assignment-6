const ProductCard = ({ product, handleAddToCart, isAdded }) => {
  const { name, description, price, period, tag, tagType, features, icon } = product;

  // short text for the period
  let periodText = "/mo";
  if (period === "one-time") {
    periodText = "/one-time";
  } else if (period === "yearly") {
    periodText = "/yr";
  }

  // badge color depends on tagType
  let tagClass = "bg-[#E1E7FF]";
  let tagTextClass = "text-gradient";
  if (tagType === "best-seller") {
    tagClass = "bg-[#FEF3C6]";
    tagTextClass = "text-[#BB4D00]";
  } else if (tagType === "new") {
    tagClass = "bg-[#DBFCE7]";
    tagTextClass = "text-[#0A883E]";
  }

  return (
    <div className="relative bg-white border-2 border-[#F2F2F2] rounded-2xl p-6 flex flex-col gap-4">
      <span className={`absolute top-2.5 right-2.5 ${tagClass} rounded-full px-3 py-1.5`}>
        <span className={`${tagTextClass} font-medium text-sm`}>{tag}</span>
      </span>

      <div className="w-[60px] h-[60px] rounded-full bg-white border border-[#F2F2F2] flex items-center justify-center">
        <img src={icon} alt={name} className="w-8 h-8" />
      </div>

      <h3 className="text-[#101727] font-bold text-2xl">{name}</h3>
      <p className="text-[#627382] text-base leading-5">{description}</p>

      <p className="text-[#101727] font-bold text-2xl">
        ${price}
        <span className="text-[#627382] font-normal text-base">{periodText}</span>
      </p>

      <ul className="flex flex-col gap-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2 text-[#627382] font-medium text-base leading-5">
            <img src="/assets/check.svg" alt="check" className="w-5 h-5" />
            {feature}
          </li>
        ))}
      </ul>

      <button
        onClick={() => handleAddToCart(product)}
        disabled={isAdded}
        className={`mt-auto bg-gradient text-white font-bold text-base rounded-full h-[52px] w-full ${isAdded ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
      >
        {isAdded ? "Added to Cart" : "Buy Now"}
      </button>
    </div>
  );
};

export default ProductCard;
