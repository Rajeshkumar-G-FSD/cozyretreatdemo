import React, { useState } from 'react';
import { Project } from '../types';
import { X, MapPin, Calendar, Layers, Quote, ArrowRight } from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project;
  onClose: () => void;
  onBookConsultation: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onBookConsultation,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const images = project.gallery && project.gallery.length > 0
    ? project.gallery
    : [project.image];

  return (
    <div className="fixed inset-0 bg-[#201b16]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#F8F3EA] max-w-3xl w-full rounded-3xl p-8 sm:p-10 border border-[#dfd9d1] relative max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#e3dcd4] transition-colors"
        >
          <X className="w-6 h-6 text-[#201b16]" />
        </button>

        {/* Image Gallery */}
        <div className="overflow-hidden rounded-2xl mb-4 relative">
          <img
            src={images[activeImageIndex]}
            alt={project.title}
            className="w-full h-80 sm:h-96 object-cover transition-all duration-300"
          />

          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-[#201b16]/40 backdrop-blur-md px-3 py-1.5 rounded-full">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    idx === activeImageIndex ? 'bg-[#F8F3EA] scale-125' : 'bg-[#F8F3EA]/50'
                  }`}
                  aria-label={`View image ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Title & Metadata */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2 border-b border-[#dfd9d1] pb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#5e6540] bg-[#5e6540]/10 px-3 py-1 rounded-full inline-block mb-2">
              {project.category}
            </span>
            <h3 className="font-serif text-3xl font-bold text-[#201b16]">{project.title}</h3>
            <div className="flex items-center gap-1.5 text-xs text-[#504539] mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#5e6540]" />
              <span>{project.location}</span>
            </div>
          </div>

          <div className="text-left sm:text-right text-xs text-[#504539] space-y-1">
            <p><strong className="text-[#201b16]">Scope:</strong> {project.scope}</p>
            <p><strong className="text-[#201b16]">Footage:</strong> {project.sqft}</p>
            <p><strong className="text-[#201b16]">Timeline:</strong> {project.timeline}</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-[#504539] leading-relaxed mb-6 font-sans">
          {project.description}
        </p>

        {/* Material Palette Swatches */}
        <div className="mb-8">
          <h4 className="font-serif font-bold text-sm text-[#201b16] mb-3 uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#5e6540]" />
            <span>Organic Material Palette</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.materialPalette.map((mat, i) => (
              <span
                key={i}
                className="bg-[#f0e9df] text-[#201b16] px-3 py-1.5 rounded-xl text-xs font-medium border border-[#dfd9d1]"
              >
                {mat}
              </span>
            ))}
          </div>
        </div>

        {/* Client Quote if available */}
        {project.clientQuote && (
          <div className="bg-[#f0e9df] p-6 rounded-2xl mb-8 border-l-4 border-[#5e6540]">
            <Quote className="w-8 h-8 text-[#5e6540]/30 mb-2" />
            <p className="text-sm text-[#504539] italic font-serif leading-relaxed">
              "{project.clientQuote}"
            </p>
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={() => {
            onClose();
            onBookConsultation();
          }}
          className="w-full bg-[#5e6540] text-[#F8F3EA] py-4 rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-[#464d2a] transition-colors flex items-center justify-center gap-2"
        >
          <span>Design A Space Like This</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
