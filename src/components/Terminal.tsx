import React, { useState, useEffect, useRef } from 'react';

const bootSequence = [
  "INIT: version 2.88 booting",
  "Loading kernel modules... OK",
  "Mounting local filesystems... OK",
  "Starting network interfaces... OK",
  "Starting Docker daemon... OK",
  "Starting Kubernetes cluster... OK",
  "Connecting to AWS region us-east-1... OK",
  "Applying Terraform state... OK",
  "Deploying portfolio.yaml... OK",
  "SYSTEM READY.",
  "root@devops-portfolio:~# "
];

export const Terminal = () => {
  const [lines, setLines] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentIndex < bootSequence.length) {
      const timer = setTimeout(() => {
        setLines(prev => [...prev, bootSequence[currentIndex]]);
        setCurrentIndex(prev => prev + 1);
      }, Math.random() * 300 + 100); // Random delay between 100-400ms
      return () => clearTimeout(timer);
    }
  }, [currentIndex]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <div className="w-full max-w-2xl brutal-border bg-black text-brutal-green p-4 h-64 flex flex-col brutal-shadow relative overflow-hidden">
      {/* Terminal Header */}
      <div className="absolute top-0 left-0 w-full bg-black border-b-4 border-black flex items-center px-2 py-1 z-10">
        <div className="flex gap-2">
          <div className="w-3 h-3 bg-brutal-pink border-2 border-black"></div>
          <div className="w-3 h-3 bg-brutal-yellow border-2 border-black"></div>
          <div className="w-3 h-3 bg-brutal-cyan border-2 border-black"></div>
        </div>
        <span className="ml-4 text-xs text-white">root@devops:~</span>
      </div>
      
      {/* Terminal Content */}
      <div 
        ref={terminalRef}
        className="mt-8 flex-1 overflow-y-auto terminal-scroll font-mono text-sm sm:text-base"
      >
        {lines.map((line, i) => (
          <div key={i} className="mb-1">
            {line.startsWith("root@") ? (
              <span className="flex items-center">
                <span className="text-brutal-cyan">{line}</span>
                <span className="w-2 h-5 bg-brutal-green ml-1 animate-pulse inline-block"></span>
              </span>
            ) : (
              <span>{line}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
