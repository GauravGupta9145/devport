import React from 'react';
import { Terminal } from './components/Terminal';
import { BrutalButton } from './components/BrutalButton';
import { ProjectCard } from './components/ProjectCard';
import { Terminal as TerminalIcon, Cpu, Cloud, Shield, GitBranch, Mail, ArrowRight } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-brutal-bg relative overflow-x-hidden">
      {/* Grid Background Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-20" 
           style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }}>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white brutal-border-b z-50 border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl bg-brutal-yellow px-3 py-1 brutal-border">
            <TerminalIcon size={24} />
            <span>SYS.ADMIN</span>
          </div>
          <div className="hidden md:flex gap-6 font-bold uppercase">
            <a href="#about" className="hover:bg-brutal-pink hover:text-white px-2 py-1 transition-colors">About</a>
            <a href="#skills" className="hover:bg-brutal-cyan px-2 py-1 transition-colors">Stack</a>
            <a href="#projects" className="hover:bg-brutal-yellow px-2 py-1 transition-colors">Infra</a>
            <a href="#contact" className="hover:bg-black hover:text-white px-2 py-1 transition-colors">Ping</a>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        
        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col lg:flex-row items-center justify-center gap-12 py-12">
          <div className="flex-1 space-y-8">
            <div className="inline-block bg-brutal-pink text-white px-4 py-2 font-bold text-xl brutal-border transform -rotate-2">
              STATUS: ONLINE
            </div>
            <h1 className="text-5xl sm:text-7xl font-black uppercase leading-none tracking-tighter">
              I Build <br/>
              <span className="bg-brutal-yellow px-2 brutal-border inline-block mt-2 transform rotate-1">Resilient</span><br/>
              Systems.
            </h1>
            <p className="text-xl font-bold max-w-lg bg-white p-4 brutal-border brutal-shadow-sm">
              DevOps Engineer specializing in cloud architecture, CI/CD pipelines, and turning coffee into infrastructure as code.
            </p>
            <div className="flex flex-wrap gap-4">
              <BrutalButton color="cyan" onClick={() => document.getElementById('projects')?.scrollIntoView()}>
                View Infrastructure
              </BrutalButton>
              <BrutalButton color="black">
                <span className="flex items-center gap-2">
                  <GitBranch size={20} /> GitHub
                </span>
              </BrutalButton>
            </div>
          </div>
          <div className="flex-1 w-full">
            <div className="transform lg:rotate-2">
              <Terminal />
            </div>
          </div>
        </section>

        {/* Marquee Divider */}
        <div className="w-[100vw] relative left-1/2 right-1/2 -mx-[50vw] bg-black text-brutal-green py-4 brutal-border-y border-y-4 border-black overflow-hidden my-20 transform -rotate-1">
          <div className="whitespace-nowrap animate-[marquee_20s_linear_infinite] font-bold text-xl flex gap-8">
            <span>AUTOMATE EVERYTHING //</span>
            <span>INFRASTRUCTURE AS CODE //</span>
            <span>ZERO DOWNTIME //</span>
            <span>OBSERVABILITY //</span>
            <span>AUTOMATE EVERYTHING //</span>
            <span>INFRASTRUCTURE AS CODE //</span>
            <span>ZERO DOWNTIME //</span>
            <span>OBSERVABILITY //</span>
          </div>
        </div>

        {/* Skills Section */}
        <section id="skills" className="py-20">
          <h2 className="text-4xl md:text-6xl font-black uppercase mb-12 inline-block bg-brutal-cyan px-4 py-2 brutal-border brutal-shadow">
            Tech Stack
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Skill Category 1 */}
            <div className="bg-white p-6 brutal-border brutal-shadow">
              <div className="flex items-center gap-3 mb-4 border-b-4 border-black pb-4">
                <Cloud className="text-brutal-pink" size={32} />
                <h3 className="text-2xl font-bold uppercase">Cloud</h3>
              </div>
              <ul className="space-y-3 font-bold">
                <li className="flex items-center gap-2"><ArrowRight size={16}/> AWS (EKS, EC2, S3)</li>
                <li className="flex items-center gap-2"><ArrowRight size={16}/> Google Cloud Platform</li>
                <li className="flex items-center gap-2"><ArrowRight size={16}/> Azure</li>
                <li className="flex items-center gap-2"><ArrowRight size={16}/> Cloudflare</li>
              </ul>
            </div>

            {/* Skill Category 2 */}
            <div className="bg-brutal-yellow p-6 brutal-border brutal-shadow transform md:translate-y-8">
              <div className="flex items-center gap-3 mb-4 border-b-4 border-black pb-4">
                <Cpu className="text-black" size={32} />
                <h3 className="text-2xl font-bold uppercase">Containers</h3>
              </div>
              <ul className="space-y-3 font-bold">
                <li className="flex items-center gap-2"><ArrowRight size={16}/> Kubernetes</li>
                <li className="flex items-center gap-2"><ArrowRight size={16}/> Docker / Podman</li>
                <li className="flex items-center gap-2"><ArrowRight size={16}/> Helm</li>
                <li className="flex items-center gap-2"><ArrowRight size={16}/> Istio Service Mesh</li>
              </ul>
            </div>

            {/* Skill Category 3 */}
            <div className="bg-brutal-pink text-white p-6 brutal-border brutal-shadow">
              <div className="flex items-center gap-3 mb-4 border-b-4 border-black pb-4">
                <GitBranch className="text-white" size={32} />
                <h3 className="text-2xl font-bold uppercase">CI/CD & IaC</h3>
              </div>
              <ul className="space-y-3 font-bold">
                <li className="flex items-center gap-2"><ArrowRight size={16}/> Terraform</li>
                <li className="flex items-center gap-2"><ArrowRight size={16}/> GitHub Actions</li>
                <li className="flex items-center gap-2"><ArrowRight size={16}/> GitLab CI</li>
                <li className="flex items-center gap-2"><ArrowRight size={16}/> ArgoCD</li>
              </ul>
            </div>

            {/* Skill Category 4 */}
            <div className="bg-black text-brutal-green p-6 brutal-border brutal-shadow transform md:translate-y-8">
              <div className="flex items-center gap-3 mb-4 border-b-4 border-brutal-green pb-4">
                <Shield className="text-brutal-green" size={32} />
                <h3 className="text-2xl font-bold uppercase">Observability</h3>
              </div>
              <ul className="space-y-3 font-bold">
                <li className="flex items-center gap-2"><ArrowRight size={16}/> Prometheus</li>
                <li className="flex items-center gap-2"><ArrowRight size={16}/> Grafana</li>
                <li className="flex items-center gap-2"><ArrowRight size={16}/> ELK Stack</li>
                <li className="flex items-center gap-2"><ArrowRight size={16}/> Datadog</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20">
          <div className="flex justify-end mb-12">
            <h2 className="text-4xl md:text-6xl font-black uppercase bg-brutal-pink text-white px-4 py-2 brutal-border brutal-shadow transform rotate-2">
              Architecture
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard 
              title="Global K8s Mesh"
              description="Designed and deployed a multi-region Kubernetes cluster using Terraform and AWS EKS, connected via Istio service mesh for zero-trust networking."
              tags={['Kubernetes', 'Terraform', 'AWS', 'Istio']}
              color="bg-white"
              githubUrl="#"
            />
            <ProjectCard 
              title="GitOps Pipeline"
              description="Migrated legacy Jenkins pipelines to a fully declarative GitOps workflow using ArgoCD and GitHub Actions, reducing deployment time by 70%."
              tags={['ArgoCD', 'GitHub Actions', 'Docker']}
              color="bg-brutal-cyan"
              githubUrl="#"
              liveUrl="#"
            />
            <ProjectCard 
              title="Observability Stack"
              description="Implemented a centralized logging and monitoring solution handling 5TB/day using Prometheus, Grafana, and the ELK stack."
              tags={['Prometheus', 'Grafana', 'Elasticsearch']}
              color="bg-brutal-yellow"
              githubUrl="#"
            />
          </div>
        </section>

        {/* Experience / Stats */}
        <section className="py-20">
          <div className="bg-black text-white brutal-border p-8 md:p-12 brutal-shadow relative">
            <div className="absolute -top-6 -left-6 bg-brutal-yellow text-black px-4 py-2 font-black text-2xl brutal-border transform -rotate-6">
              SYSTEM STATS
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div className="border-l-4 border-brutal-pink pl-6">
                <div className="text-5xl font-black text-brutal-pink mb-2">99.99%</div>
                <div className="text-xl font-bold uppercase">Uptime Maintained</div>
                <p className="mt-2 text-gray-400">Across 50+ production microservices.</p>
              </div>
              <div className="border-l-4 border-brutal-cyan pl-6">
                <div className="text-5xl font-black text-brutal-cyan mb-2">500+</div>
                <div className="text-xl font-bold uppercase">Deployments/Day</div>
                <p className="mt-2 text-gray-400">Fully automated CI/CD pipelines.</p>
              </div>
              <div className="border-l-4 border-brutal-green pl-6">
                <div className="text-5xl font-black text-brutal-green mb-2">40%</div>
                <div className="text-xl font-bold uppercase">Cost Reduction</div>
                <p className="mt-2 text-gray-400">Via AWS resource optimization & spot instances.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 mb-20">
          <div className="max-w-3xl mx-auto bg-white brutal-border p-8 md:p-12 brutal-shadow text-center">
            <Mail size={48} className="mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-6">Initiate Handshake</h2>
            <p className="text-xl font-bold mb-8">
              Looking to scale your infrastructure or need a consultant for your next big migration? Let's talk.
            </p>
            <form className="space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block font-bold uppercase mb-2">Your Email</label>
                <input 
                  type="email" 
                  className="w-full p-4 brutal-border bg-brutal-bg focus:bg-white focus:outline-none focus:ring-4 focus:ring-brutal-pink transition-all"
                  placeholder="root@company.com"
                />
              </div>
              <div>
                <label className="block font-bold uppercase mb-2">Message</label>
                <textarea 
                  className="w-full p-4 brutal-border bg-brutal-bg focus:bg-white focus:outline-none focus:ring-4 focus:ring-brutal-pink transition-all h-32 resize-none"
                  placeholder="We need to migrate to K8s..."
                ></textarea>
              </div>
              <BrutalButton color="pink" className="w-full text-xl py-4 mt-4">
                Send Request (POST)
              </BrutalButton>
            </form>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-black text-white border-t-4 border-black py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 font-bold uppercase">
          <div>© {new Date().getFullYear()} SYS.ADMIN</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brutal-cyan transition-colors">GitHub</a>
            <a href="#" className="hover:text-brutal-pink transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-brutal-yellow transition-colors">Twitter</a>
          </div>
          <div className="text-brutal-green flex items-center gap-2">
            <div className="w-3 h-3 bg-brutal-green rounded-full animate-pulse"></div>
            All Systems Operational
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </div>
  );
}

export default App;
