import { ExternalLink, FolderGit2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../data/projectData.js";

const ProjectsPreview = () => {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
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

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-yellow-50 border border-yellow-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Project Preview Placeholder */}
              <div className="h-52 bg-gradient-to-br from-gray-950 to-yellow-900 flex items-center justify-center">
                <FolderGit2 size={64} className="text-yellow-400" />
              </div>

              <div className="p-7">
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
        <div className="text-center mt-12">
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
