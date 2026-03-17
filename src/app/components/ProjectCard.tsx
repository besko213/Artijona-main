import React, { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectCardProps {
  image: string;
  title: string;
  location: string;
  year: string;
}

export function ProjectCard({ image, title, location, year }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative overflow-hidden cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <ImageWithFallback 
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      <div className={`absolute inset-0 bg-[#3C78D5]/90 flex items-center justify-center transition-opacity duration-300 ${
        isHovered ? 'opacity-100' : 'opacity-0'
      }`}>
        <div className="text-center text-white px-6">
          <h3 className="text-2xl font-semibold mb-2">{title}</h3>
          <p className="text-white/90 mb-1">{location}</p>
          <p className="text-white/70">{year}</p>
          <div className="mt-4 text-sm font-medium">View Project →</div>
        </div>
      </div>
    </div>
  );
}
