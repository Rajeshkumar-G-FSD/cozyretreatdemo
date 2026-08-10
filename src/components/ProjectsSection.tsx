import React from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data/mockData';
import { ArrowRight } from 'lucide-react';
import { AnimatedEyebrow, AnimatedTitle } from './AnimatedHeading';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  return (
    <section id="projects" className="py-20 sm:py-28 px-6 bg-[#F8F3EA] relative">
      <div className="max-w-[1320px] mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div>
            <AnimatedEyebrow className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8c7853] mb-3">
              OUR PROJECTS
            </AnimatedEyebrow>
            <AnimatedTitle className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#201b16] font-normal leading-tight">
              Spaces that feel like home.
            </AnimatedTitle>
          </div>

          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
            }}
            className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#201b16] hover:text-[#5e6540] transition-colors self-start md:self-end pb-1"
          >
            <span>VIEW ALL PROJECTS</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#5e6540]" />
          </a>
        </div>

        {/* 5 Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 lg:gap-6">
          {PROJECTS.slice(0, 5).map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative overflow-hidden mb-3 rounded-2xl h-52 sm:h-56 md:h-60 bg-[#e3dcd4]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div>
                <h4 className="font-sans font-bold text-sm text-[#201b16] group-hover:text-[#5e6540] transition-colors leading-tight mb-1">
                  {project.title}
                </h4>
                <p className="text-xs text-[#504539] font-sans font-normal">
                  {project.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

