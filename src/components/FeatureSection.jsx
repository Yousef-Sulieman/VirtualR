import { features } from "../constants";

const FeatureSection = () => {
  return (
    <section id="features" className="relative mt-20 border-b border-neutral-800 py-20">
      {/* Header */}
      <div className="text-center">
        <span className="bg-neutral-900 text-orange-500 rounded-full text-sm font-medium px-3 py-1 uppercase">
          Features
        </span>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl mt-8 tracking-wide font-semibold">
          Easily build{" "}
          <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
            your code
          </span>
        </h2>
      </div>

      {/* Features Grid */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 px-4 lg:px-0">
        {features.map(({ icon, text, description }, index) => (
          <div
            key={index}
            className="flex items-start p-6 rounded-xl bg-neutral-900/30 border border-neutral-800 hover:border-orange-500 transition"
          >
            {/* Icon */}
            <div className="flex h-12 w-12 p-3 bg-neutral-900 text-orange-600 justify-center items-center rounded-full shadow-md shadow-orange-600/20 mr-6">
              {icon}
            </div>

            {/* Text */}
            <div>
              <h5 className="text-xl font-semibold mb-3">{text}</h5>
              <p className="text-neutral-400 leading-relaxed">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;
