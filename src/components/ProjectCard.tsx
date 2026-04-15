import React from 'react';
import { Github, ExternalLink, Server } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  color: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  tags,
  color,
  githubUrl,
  liveUrl
}) => {
  return (
    <div className={`brutal-border p-6 brutal-shadow flex flex-col h-full ${color}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="bg-black text-white p-2 brutal-border">
          <Server size={24} />
        </div>
        <div className="flex gap-2">
          {githubUrl && (
            <a href={githubUrl} className="p-2 bg-white brutal-border hover:bg-brutal-yellow transition-colors">
              <Github size={20} />
            </a>
          )}
          {liveUrl && (
            <a href={liveUrl} className="p-2 bg-white brutal-border hover:bg-brutal-cyan transition-colors">
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>
      
      <h3 className="text-2xl font-bold mb-2 uppercase bg-white inline-block px-2 py-1 brutal-border self-start">
        {title}
      </h3>
      
      <p className="mb-6 font-bold bg-white/90 p-3 brutal-border flex-grow">
        {description}
      </p>
      
      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.map(tag => (
          <span key={tag} className="bg-black text-white px-2 py-1 text-sm font-bold brutal-border">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};
