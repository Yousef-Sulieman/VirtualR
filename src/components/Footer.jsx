import { resourcesLinks, platformLinks, communityLinks } from "../constants";
import { Twitter, Github, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-neutral-700 py-12 bg-neutral-950 text-neutral-300">
      <div className="container mx-auto px-4 lg:px-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Logo + description */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4 cursor-pointer hover:text-[#ff6900] transition">VirtualR</h3>
          <p className="text-neutral-400">
            Build tools for developers to create immersive VR applications
            easily. Empower your creativity today!
          </p>
          <div className="flex mt-4 space-x-4 text-neutral-400">
            <a href="#" className="hover:text-white transition">
              <Twitter />
            </a>
            <a href="#" className="hover:text-white transition">
              <Github />
            </a>
            <a href="#" className="hover:text-white transition">
              <Linkedin />
            </a>
          </div>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-md font-semibold mb-4 text-white">Resources</h3>
          <ul className="space-y-2">
            {resourcesLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  className="hover:text-white transition-colors"
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Platform */}
        <div>
          <h3 className="text-md font-semibold mb-4 text-white">Platform</h3>
          <ul className="space-y-2">
            {platformLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  className="hover:text-white transition-colors"
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Community */}
        <div>
          <h3 className="text-md font-semibold mb-4 text-white">Community</h3>
          <ul className="space-y-2">
            {communityLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  className="hover:text-white transition-colors"
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="text-center text-neutral-500 mt-12 text-sm">
        &copy; {new Date().getFullYear()} VirtualR. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
