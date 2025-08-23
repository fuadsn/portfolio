const Skills = () => {
  const skills = [
    { category: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind CSS","Flutter"] },
    { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Supabase"] },
    { category: "Tools", items: ["Git", "Docker", "AWS", "Figma"] },
    { category: "Language", items: ["Python", 'Javascript', 'Dart'] },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="terminal-prompt mb-8">
          <span className="font-mono text-terminal-green">ls -la skills/</span>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skillSet, index) => (
            <div key={index} className="terminal-border bg-card p-6 rounded">
              <h3 className="font-mono text-terminal-green text-lg mb-4">
                {skillSet.category}/
              </h3>
              <ul className="space-y-2">
                {skillSet.items.map((skill, skillIndex) => (
                  <li key={skillIndex} className="font-inter font-extralight text-foreground">
                    • {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;