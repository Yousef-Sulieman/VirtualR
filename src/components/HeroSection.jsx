import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";

const HeroSection = () => {
  return (
    <div id="hero" className="flex flex-col items-center mt-10  px-4">
      {/* Title */}
      <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide font-bold">
        VirtualR build tools
        <span className="bg-gradient-to-r from-orange-500 to-red-800 text-transparent bg-clip-text">
          {" "}
          for developers
        </span>
      </h1>

      {/* Subtext */}
      <p className="mt-8 text-lg text-center text-neutral-400 max-w-3xl">
        Empower your creativity and bring your VR app ideas to life with our
        intuitive development tools. Get started today and turn your imagination
        into immersive reality!
      </p>

      {/* Buttons */}
      <div className="flex justify-center mt-10">
        <a
          href="#"
          className="bg-gradient-to-r from-orange-500 to-orange-800 py-3 px-5 mx-3 rounded-md hover:opacity-90 transition-all"
        >
          Start for free
        </a>
        <a
          href="#"
          className="py-3 px-5 mx-3 rounded-md border border-neutral-600 hover:border-orange-600 transition"
        >
          Documentation
        </a>
      </div>

      {/* Videos */}
      <div className="flex flex-col lg:flex-row mt-12 items-center justify-center gap-6 w-full">
        {[video1, video2].map((video, i) => (
          <video
            key={i}
            autoPlay
            loop
            muted
            playsInline
            className="rounded-lg w-full lg:w-1/2 border border-orange-700 shadow-md shadow-orange-400"
          >
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
