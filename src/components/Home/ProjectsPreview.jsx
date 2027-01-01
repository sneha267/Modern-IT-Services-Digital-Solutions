import { useState } from "react";
import {
  ExternalLink,
  FolderGit2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../data/projectData.js";

const ProjectsPreview = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Next Project
  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  // Previous Project
  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section className="bg-white py-4 px-3 sm:py-12 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <span className="text-yellow-600 font-semibold uppercase tracking-wider text-sm">
            Our Portfolio
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold mt-3">
            Projects That <span className="text-yellow-600">Inspire</span>
          </h2>

          <p className="text-gray-600 mt-5 leading-7">
            Explore some of our digital projects that demonstrate our approach
            to technology, creativity, and problem-solving.
          </p>
        </div>

        {/* ================= MOBILE SLIDER ================= */}
        <div className="md:hidden">
          {/* Slider Cards */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${activeIndex * 100}%)`,
              }}
            >
              {projects.map((project) => (
                <div key={project.id} className="w-full flex-shrink-0 px-1">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-2xl overflow-hidden shadow-sm">
                    {/* Project Preview */}
                    <div className="h-52 bg-gradient-to-br from-gray-950 to-yellow-900 flex items-center justify-center">
                      <FolderGit2 size={64} className="text-yellow-400" />
                    </div>

                    {/* Project Details */}
                    <div className="p-4">
                      <span className="text-yellow-700 text-sm font-semibold">
                        {project.category}
                      </span>

                      <h3 className="text-2xl font-bold mt-2 mb-3">
                        {project.title}
                      </h3>

                      <p className="text-gray-600 leading-7 mb-5">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="bg-yellow-100 text-yellow-800 border border-yellow-300 px-3 py-1 rounded-full text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Project Link */}
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-yellow-700 font-semibold hover:text-yellow-900 transition"
                      >
                        View Project
                        <ExternalLink size={17} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Slider Navigation */}
          {projects.length > 1 && (
            <div className="flex justify-center items-center gap-5 mt-6">
              {/* Previous Button */}
              <button
                onClick={prevSlide}
                aria-label="Previous project"
                className="p-2 rounded-full border border-yellow-300 text-yellow-700 hover:bg-yellow-400 hover:text-white transition"
              >
                <ChevronLeft size={22} />
              </button>

              {/* Indicator Dots */}
              <div className="flex items-center gap-2">
                {projects.map((project, index) => (
                  <button
                    key={project.id}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to project ${index + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeIndex === index
                        ? "w-7 bg-yellow-500"
                        : "w-2.5 bg-yellow-200"
                    }`}
                  />
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={nextSlide}
                aria-label="Next project"
                className="p-2 rounded-full border border-yellow-300 text-yellow-700 hover:bg-yellow-400 hover:text-white transition"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          )}
        </div>

        {/* ================= TABLET & DESKTOP GRID ================= */}
        <div className="hidden md:grid md:grid-cols-2 gap-5 sm:gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-yellow-50 border border-yellow-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Project Preview */}
              <div className="h-52 bg-gradient-to-br from-gray-950 to-yellow-900 flex items-center justify-center">
                <FolderGit2 size={64} className="text-yellow-400" />
              </div>

              {/* Project Details */}
              <div className="p-4 sm:p-7">
                <span className="text-yellow-700 text-sm font-semibold">
                  {project.category}
                </span>

                <h3 className="text-2xl font-bold mt-2 mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-600 leading-7 mb-5">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-yellow-100 text-yellow-800 border border-yellow-300 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Link */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-yellow-700 font-semibold hover:text-yellow-900 transition"
                >
                  View Project
                  <ExternalLink size={17} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-8 sm:mt-12">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 bg-yellow-400 text-black px-7 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            View All Projects
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsPreview;
