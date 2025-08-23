const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="terminal-prompt mb-4">
          <span className="font-mono text-terminal-green">whoami</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-inter font-extralight tracking-tight mb-6">
          Fuad Sanin
        </h1>
        
        <div className="space-y-2 text-xl md:text-2xl font-inter font-extralight text-muted-foreground">
          <p>Product Engineer</p>
          <p>Tinkerer</p>
          <p className="font-mono text-terminal-green">./building_digital_experiences</p>
        </div>
        
        <div className="mt-8 flex justify-center">
          <span className="terminal-cursor font-mono text-xl"></span>
        </div>
      </div>
    </section>
  );
};

export default Hero;