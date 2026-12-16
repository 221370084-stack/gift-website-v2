
export default function ShippingReturns() {
  return (
    <section className="min-h-screen bg-[#E9E2D7] px-6 py-20">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="text-sm uppercase tracking-[5px] text-[#A47B62] mb-4">
            Delivery & Return Information
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-[#49372F] mb-5">
            Shipping & Returns
          </h1>

          <p className="text-lg text-[#806B5E] italic">
            Your Happiness Is Our Priority! 💗
          </p>

          <p className="text-[#705D52] max-w-2xl mx-auto mt-6 leading-8">
            Please read our shipping and return policy
            before placing your order.
          </p>

        </div>

        {/* Policy Content */}
        <div className="bg-[#F8F4EF] rounded-2xl p-7 md:p-12 shadow-sm space-y-10">

          {/* Shipping */}
          <div>
            <div className="text-4xl mb-4">🚚</div>

            <h2 className="text-2xl font-semibold text-[#49372F] mb-4">
              01. Shipping Policy
            </h2>

            <p className="text-[#705D52] leading-8">
              We carefully prepare and pack every order
              to make sure your gifts reach their destination
              safely. Delivery time may vary depending on
              your location and product availability.
            </p>
          </div>

          {/* Custom Orders */}
          <div>
            <div className="text-4xl mb-4">🎁</div>

            <h2 className="text-2xl font-semibold text-[#49372F] mb-4">
              02. Custom Orders
            </h2>

            <p className="text-[#705D52] leading-8">
              Returns and exchanges are not applicable
              on customized gifts, personalized gift boxes,
              gift baskets and specially designed bouquets.
            </p>
          </div>

          {/* Cakes */}
          <div>
            <div className="text-4xl mb-4">🎂</div>

            <h2 className="text-2xl font-semibold text-[#49372F] mb-4">
              03. Cakes & Fresh Items
            </h2>

            <p className="text-[#705D52] leading-8">
              Cakes, flowers and other fresh or perishable
              products cannot be returned or exchanged.
            </p>
          </div>

          {/* Ready Made Products */}
          <div>
            <div className="text-4xl mb-4">📦</div>

            <h2 className="text-2xl font-semibold text-[#49372F] mb-4">
              04. Ready-Made Products
            </h2>

            <p className="text-[#705D52] leading-8">
              Returns may be accepted on eligible ready-made
              products. However, customers are responsible
              for paying the return delivery charges.
              Products must be unused and in their original
              condition and packaging.
            </p>
          </div>

          {/* Damaged Products */}
          <div>
            <div className="text-4xl mb-4">❤️</div>

            <h2 className="text-2xl font-semibold text-[#49372F] mb-4">
              05. Damaged or Incorrect Products
            </h2>

            <p className="text-[#705D52] leading-8">
              If you receive a damaged or incorrect product,
              please contact us within 24 hours of delivery
              with clear pictures or videos so we can
              review and resolve the issue.
            </p>
          </div>

        </div>

        {/* Bottom Message */}
        <div className="text-center mt-16">

          <h2 className="text-2xl md:text-3xl font-semibold text-[#49372F] mb-5">
            Thank You For Understanding! 💝
          </h2>

          <p className="text-[#806B5E] leading-8 max-w-2xl mx-auto">
            We always try our best to deliver happiness
            with every order. Thank you for choosing us
            for your special moments!
          </p>

          <p className="text-[#A47B62] font-semibold italic mt-6">
            Spread Love, Share Happiness! ❤️
          </p>

        </div>

      </div>

    </section>
  );
}
