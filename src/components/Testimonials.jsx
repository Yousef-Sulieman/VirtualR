import { testimonials } from "../constants";

const Testimonials = () => {
  return (
    <section className="mt-20 px-4 lg:px-0" id="testimonials">
      {/* Title */}
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-10 lg:my-20 font-bold tracking-wide">
        What People are Saying
      </h2>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map(({ text, user, company, image }, index) => (
          <div
            key={index}
            className="
              bg-neutral-900 
              rounded-xl 
              p-6 
              border 
              border-neutral-800 
              shadow-md 
              shadow-black/20 
              transition 
              transform 
              hover:scale-105 
              hover:shadow-2xl 
              hover:border-orange-500
            "
          >
            <p className="text-neutral-300 mb-6 leading-relaxed">{text}</p>

            <div className="flex items-center mt-4 cursor-pointer">
              <img
                src={image}
                alt={user}
                className="w-12 h-12 rounded-full border border-neutral-700 mr-4 transition hover:border-orange-500"
              />
              <div>
                <h6 className="text-white font-semibold transition hover:text-orange-500">
                  {user}
                </h6>
                <span className="text-neutral-500 text-sm italic">{company}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
