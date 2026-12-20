const Cart = () => {
  return (
    <div className="bg-white border-2 border-[#F2F2F2] rounded-2xl p-5 md:p-10 flex flex-col gap-6">
      <h3 className="text-[#101727] font-bold text-2xl">Your Cart</h3>
      <p className="text-[#627382] text-base text-center py-10">
        Your cart is empty. Go to Products and add a tool you like.
      </p>
    </div>
  );
};

export default Cart;
