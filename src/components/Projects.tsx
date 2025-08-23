const Projects = () => {
  const projects = [
    {
      name: "portfolio-website",
      description: "Minimalist portfolio with terminal aesthetic",
      tech: ["React", "TypeScript", "Tailwind"],
      status: "deployed"
    },
    {
      name: "task-manager-app", 
      description: "Full-stack productivity application",
      tech: ["Next.js", "PostgreSQL", "Prisma"],
      status: "in-progress"
    },
    {
      name: "weather-dashboard",
      description: "Real-time weather tracking interface", 
      tech: ["React", "API Integration", "Charts"],
      status: "completed"
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="terminal-prompt mb-8">
          <span className="font-mono text-terminal-green">git log --oneline</span>
        </div>
        
        <div className="space-y-6">
          {projects.map((project, index) => (
            <div key={index} className="terminal-border bg-card p-6 rounded hover:bg-secondary/50 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-mono text-lg text-terminal-green">
                  {project.name}
                </h3>
                <span className={`font-mono text-xs px-2 py-1 rounded ${
                  project.status === 'deployed' ? 'bg-accent/20 text-accent' :
                  project.status === 'completed' ? 'bg-primary/20 text-primary' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {project.status}
                </span>
              </div>
              
              <p className="font-inter font-extralight text-foreground mb-3">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, techIndex) => (
                  <span key={techIndex} className="font-mono text-xs text-terminal-dim">
                    [{tech}]
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;