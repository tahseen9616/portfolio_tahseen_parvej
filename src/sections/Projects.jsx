import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const libraryRef = useRef(null);
  const ycDirectoryRef = useRef(null);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 1, y: 30 },
      { opacity: 1, y: 0, duration: 1.5 }
    );

    // Animations for each app showcase
    const cards = [rydeRef.current, libraryRef.current, ycDirectoryRef.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 1,
          scale: 0.95,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="projects" ref={sectionRef} className="app-showcase flex-col">
      <div className="w-full mb-10 flex justify-start">
        <h1 className="md:text-[80px] sm:text-[40px] text-[30px] font-bold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          Featured Projects
        </h1>
      </div>
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={rydeRef} className="first-project-wrapper card-border rounded-3xl p-6 lg:p-10">
            <div className="image-wrapper bg-transparent flex justify-center items-center relative py-10">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-purple-600/30 blur-[80px] rounded-full pointer-events-none" />
              <img src="/images/project2.png" alt="Resume Builder Platform" className="max-h-[400px] w-auto object-contain rounded-2xl relative z-10 drop-shadow-2xl" />
            </div>
            <div className="text-content">
              <h2>
                Resume Builder Web Application
              </h2>
              <ul className="text-white-50 md:text-xl mt-4 list-disc ms-5 flex flex-col gap-2">
                <li>Built a fast web application for crafting ATS-friendly resumes.</li>
                <li>Engineered secure JWT authentication to manage sessions and protect data.</li>
                <li>Designed a responsive, modern UI using Tailwind CSS.</li>
              </ul>
              <div className="flex gap-6 mt-8 flex-wrap">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" alt="React" className="w-12 h-12" title="React.js" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" alt="MongoDB" className="w-12 h-12" title="MongoDB" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind CSS" className="w-12 h-12" title="Tailwind CSS" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" alt="Node.js" className="w-12 h-12" title="Node.js" />
              </div>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden gap-10">
            <div className="project flex flex-col gap-4 card-border rounded-3xl p-6" ref={libraryRef}>
              <div className="image-wrapper bg-transparent flex justify-center items-center relative py-8">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-blue-500/30 blur-[60px] rounded-full pointer-events-none" />
                <img
                  src="/images/project1.png"
                  alt="Library Management System"
                  className="max-h-56 w-auto object-contain relative z-10 rounded-xl drop-shadow-xl"
                />
              </div>
              <h2 className="text-2xl mt-2 font-bold">Library Management System</h2>
              <ul className="text-white-50 text-base flex-1 list-disc ms-5 mt-2 flex flex-col gap-2">
                <li>Developed a robust console system entirely in Python.</li>
                <li>Integrated local SQL databases for secure tracking.</li>
                <li>Managed daily book lifecycles and advanced issue ledgers.</li>
              </ul>
              <div className="flex gap-4 mt-2">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" alt="Python" className="w-10 h-10" title="Python" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" alt="SQL" className="w-10 h-10" title="MySQL" />
              </div>
            </div>

            <div className="project flex flex-col gap-4 card-border rounded-3xl p-6" ref={ycDirectoryRef}>
              <div className="image-wrapper bg-transparent flex justify-center items-center relative py-8">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-pink-500/30 blur-[60px] rounded-full pointer-events-none" />
                <img src="/images/project3.png" alt="3D Portfolio Website" className="max-h-56 w-auto object-contain relative z-10 rounded-xl drop-shadow-xl" />
              </div>
              <h2 className="text-2xl mt-2 font-bold">3D Modern Web Portfolio</h2>
              <ul className="text-white-50 text-base flex-1 list-disc ms-5 mt-2 flex flex-col gap-2">
                <li>Constructed an immersive 3D architectural showcase.</li>
                <li>Combined React Three Fiber geometry with GSAP scrolling.</li>
                <li>Optimized front-end experiences for high-fidelity aesthetics.</li>
              </ul>
              <div className="flex gap-4 mt-2">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" alt="React" className="w-10 h-10" title="React.js" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg" alt="Three.js" className="w-10 h-10 bg-white rounded-full p-0.5" title="Three.js" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind CSS" className="w-10 h-10" title="Tailwind CSS" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
