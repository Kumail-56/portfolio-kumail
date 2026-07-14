import { ExternalLink, Clock, CheckCircle } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  status: 'completed' | 'coming-soon';
  tech: string[];
  color: string;
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: 'Personal Portfolio Website',
      description:
        'A modern, responsive portfolio website showcasing my skills, projects, and contact information. Built with React and Tailwind CSS.',
      status: 'completed',
      tech: ['React', 'TypeScript', 'Tailwind CSS'],
      color: 'from-primary-400 to-primary-600',
    },
    {
      title: 'To-Do List Application',
      description: 'A task management application with features to add, edit, delete, and organize tasks efficiently.',
      status: 'coming-soon',
      tech: ['Coming Soon'],
      color: 'from-gray-500 to-gray-600',
    },
    {
      title: 'Calculator App',
      description: 'A functional calculator application with basic arithmetic operations and clean UI.',
      status: 'coming-soon',
      tech: ['Coming Soon'],
      color: 'from-gray-500 to-gray-600',
    },
    {
      title: 'Weather App',
      description: 'A weather application that fetches real-time weather data for any city using a weather API.',
      status: 'coming-soon',
      tech: ['Coming Soon'],
      color: 'from-gray-500 to-gray-600',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-dark-800 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-primary-600/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A collection of projects I've built and projects I'm planning to work on.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded-full mt-6" />
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`glass-card-dark rounded-2xl p-6 group hover:border-primary-500/40 transition-all duration-300 ${
                project.status === 'coming-soon' ? 'opacity-70' : ''
              }`}
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                  {project.status === 'completed' ? (
                    <CheckCircle className="w-6 h-6 text-white" />
                  ) : (
                    <Clock className="w-6 h-6 text-white" />
                  )}
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'completed'
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                  }`}
                >
                  {project.status === 'completed' ? 'Completed' : 'Coming Soon'}
                </span>
              </div>

              {/* Project Content */}
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.description}</p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-dark-700 rounded-lg text-xs text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* View Project Link */}
              {project.status === 'completed' && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 text-sm font-medium group/link"
                  >
                    View Project
                    <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
