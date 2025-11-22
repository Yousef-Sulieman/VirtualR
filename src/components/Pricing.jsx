import { CheckCircle2 } from "lucide-react";
import { pricingOptions } from "../constants";

const Pricing = () => {
  return (
    <section id="pricing" className="mt-20 px-4 lg:px-0">
      {/* Title */}
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-8 font-bold tracking-wide">
        Pricing
      </h2>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {pricingOptions.map(({ title, price, features }, index) => (
          <div
            key={index}
            className={`p-8 border rounded-xl transition transform hover:scale-105 ${
              title === "Pro"
                ? "border-orange-500 bg-gradient-to-b from-orange-900/10 to-transparent"
                : "border-neutral-700"
            }`}
          >
            {/* Title */}
            <p className="text-4xl font-bold mb-4 flex items-center justify-center">
              {title}
              {title === "Pro" && (
                <span className="ml-2 text-xl bg-gradient-to-r from-orange-500 to-red-400 text-transparent bg-clip-text font-semibold">
                  (Most Popular)
                </span>
              )}
            </p>

            {/* Price */}
            <p className="text-center text-5xl font-bold mb-8">
              {price}
              <span className="text-neutral-400 text-xl ml-1">/Month</span>
            </p>

            {/* Features */}
            <ul className="space-y-4 mb-8">
              {features.map((feature, i) => (
                <li key={i} className="flex items-center text-neutral-300">
                  <CheckCircle2 className="text-green-500 mr-2" />
                  {feature}
                </li>
              ))}
            </ul>

            {/* Subscribe Button */}
            <a
              href="#"
              className={`block text-center w-full py-3 rounded-lg font-semibold transition ${
                title === "Pro"
                  ? "bg-gradient-to-r from-orange-500 to-orange-800 text-white hover:opacity-90"
                  : "border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
              }`}
            >
              Subscribe
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
