const Cart = ({ cart, handleRemove, handleCheckout }) => {
  // total price of all products in the cart
  let total = 0;
  cart.forEach((item) => {
    total = total + item.price;
  });

  return (
    <div className="bg-white border-2 border-[#F2F2F2] rounded-2xl p-5 md:p-10 flex flex-col gap-6">
      <h3 className="text-[#101727] font-bold text-2xl">Your Cart</h3>

      {cart.length === 0 ? (
        <p className="text-[#627382] text-base text-center py-10">
          Your cart is empty. Go to Products and add a tool you like.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-[#F9FAFC] rounded-2xl p-4 md:p-5 flex items-center gap-4">
              <div className="w-[60px] h-[60px] min-w-[60px] rounded-full bg-white border border-[#F2F2F2] flex items-center justify-center">
                <img src={item.icon} alt={item.name} className="w-8 h-8" />
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <h4 className="text-[#101727] font-semibold text-lg md:text-xl">{item.name}</h4>
                <p className="text-[#627382] font-medium text-base leading-5">${item.price}</p>
              </div>
              <button
                onClick={() => handleRemove(item)}
                className="text-[#FF3980] font-bold text-base cursor-pointer"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {cart.length > 0 && (
        <>
          <div className="flex items-center justify-between gap-6">
            <p className="text-[#627382] text-base">Total:</p>
            <p className="text-[#101727] font-bold text-2xl">${total}</p>
          </div>
          <button
            onClick={handleCheckout}
            className="bg-gradient text-white font-bold text-base rounded-full h-[52px] w-full cursor-pointer"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
