import { CheckCircle2 } from "lucide-react";
import codeImg from "../assets/code.jpg";
import { checklistItems } from "../constants";

const Workflow = () => {
  return (
    <section id="workflow" className="mt-20 px-4 lg:px-0">
      {/* Title */}
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center tracking-wide font-bold">
        Accelerate your{" "}
        <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
          coding workflow.
        </span>
      </h2>

      {/* Content */}
      <div className="flex flex-col lg:flex-row items-center justify-center mt-12 gap-12">
        {/* Image */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src={codeImg}
            alt="Coding"
            className="rounded-xl shadow-lg border border-neutral-800"
          />
        </div>

        {/* Checklist */}
        <div className="w-full lg:w-1/2 flex flex-col gap-8 pt-8 lg:pt-0">
          {checklistItems.map(({ title, description }, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="flex justify-center items-center h-10 w-10 p-2 bg-neutral-900 text-green-400 rounded-full shadow-md shadow-green-400/20">
                <CheckCircle2 />
              </div>
              <div>
                <h5 className="text-xl font-semibold mb-1">{title}</h5>
                <p className="text-neutral-400 leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
