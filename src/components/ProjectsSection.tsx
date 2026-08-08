import React, { useState } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data/mockData';
import { ArrowRight, MapPin, Eye } from 'lucide-react';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Living', 'Kitchen', 'Bath', 'Retreat', 'Full Residence'];

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 px-6 bg-[#F8F3EA] relative">
      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#504539] mb-2">
              Our Projects
            </p>
            <h2 className="text-4xl sm:text-5xl font-serif text-[#201b16]">
              Spaces that feel like home.
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                  activeCategory === cat
                    ? 'bg-[#5e6540] text-[#F8F3EA] shadow-sm'
                    : 'bg-[#f0e9df] text-[#504539] hover:bg-[#e3dcd4]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer flex flex-col justify-between"
            >
              <div className="relative overflow-hidden mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-72 object-cover shadow-md group-hover:scale-105 transition-transform duration-700 ${
                    project.cornerClass || 'rounded-[40px]'
                  }`}
                />
                
                {/* Overlay on hover */}
                <div
                  className={`absolute inset-0 bg-[#201b16]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center ${
                    project.cornerClass || 'rounded-[40px]'
                  }`}
                >
                  <span className="bg-[#F8F3EA] text-[#201b16] px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center gap-2 shadow-md">
                    <Eye className="w-3.5 h-3.5 text-[#5e6540]" />
                    <span>View Project</span>
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-xl font-serif text-[#201b16] group-hover:text-[#5e6540] transition-colors">
                  {project.title}
                </h4>
                <div className="flex items-center gap-1.5 text-xs text-[#504539] mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#5e6540]" />
                  <span>{project.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Link */}
        <div className="mt-16 text-center">
          <button
            onClick={() => setActiveCategory('All')}
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#5e6540] hover:text-[#464d2a] border-b-2 border-[#5e6540] pb-1 transition-all"
          >
            <span>View All Curated Portfolios</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
