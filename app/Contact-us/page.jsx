
export default function Contact() {
  return (
    <section className="min-h-screen bg-[#E9E2D7] px-6 py-20">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="text-sm uppercase tracking-[5px] text-[#A47B62] mb-4">
            We'd Love To Hear From You
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-[#49372F] mb-5">
            Contact Us
          </h1>

          <p className="text-lg text-[#806B5E] italic">
            Let's Make Your Special Moments More Beautiful! 💗
          </p>

          <p className="text-[#705D52] max-w-2xl mx-auto mt-6 leading-8">
            Have a question or looking for a perfect gift?
            We'd love to help you! Get in touch with us and
            let us make your special moments unforgettable.
          </p>

        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">

          {/* Email */}
          <a
            href="mailto:DMGB@gmail.com"
            className="bg-[#F8F4EF] p-8 rounded-2xl text-center shadow-sm hover:shadow-lg transition duration-300"
          >
            <div className="text-5xl mb-5">✉️</div>

            <h2 className="text-2xl font-semibold text-[#49372F] mb-3">
              Email Us
            </h2>

            <p className="text-[#806B5E] break-all">
              DMGB@gmail.com
            </p>
          </a>

          {/* Phone */}
          <a
            href="tel:034212364555"
            className="bg-[#F8F4EF] p-8 rounded-2xl text-center shadow-sm hover:shadow-lg transition duration-300"
          >
            <div className="text-5xl mb-5">📞</div>

            <h2 className="text-2xl font-semibold text-[#49372F] mb-3">
              Call Us
            </h2>

            <p className="text-[#806B5E]">
              0342 12364555
            </p>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/9234212364555"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F8F4EF] p-8 rounded-2xl text-center shadow-sm hover:shadow-lg transition duration-300"
          >
            <div className="text-5xl mb-5">💬</div>

            <h2 className="text-2xl font-semibold text-[#49372F] mb-3">
              WhatsApp
            </h2>

            <p className="text-[#806B5E]">
              0342 12364555
            </p>

            <p className="text-sm text-[#A47B62] mt-3 font-medium">
              Chat With Us
            </p>
          </a>

          {/* Address */}
          <div className="bg-[#F8F4EF] p-8 rounded-2xl text-center shadow-sm hover:shadow-lg transition duration-300">

            <div className="text-5xl mb-5">📍</div>

            <h2 className="text-2xl font-semibold text-[#49372F] mb-3">
              Our Location
            </h2>

            <p className="text-[#806B5E] leading-7">
              Peoples Colony,
              <br />
              Gujranwala, Pakistan.
            </p>

          </div>

        </div>

        {/* Bottom Message */}
        <div className="text-center mt-20">

          <h2 className="text-2xl md:text-3xl font-semibold text-[#49372F] mb-5">
            We're Always Here For You! 💝
          </h2>

          <p className="text-[#806B5E] leading-8 max-w-2xl mx-auto">
            Your happiness is our priority. Whether you need
            a beautiful gift basket, a lovely bouquet, or a
            customized gift box, feel free to contact us anytime.
          </p>

          <p className="text-[#A47B62] font-semibold italic mt-6">
            Thank You For Choosing Us! ❤️
          </p>

        </div>

      </div>

    </section>
  );
}
