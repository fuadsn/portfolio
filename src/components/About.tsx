const About = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="terminal-prompt mb-8">
          <span className="font-mono text-terminal-green">cat about.txt</span>
        </div>
        
        <div className="terminal-border bg-card p-8 rounded">
          <p className="text-lg font-inter font-extralight leading-relaxed text-foreground">
            I'm a passionate developer who enjoys creating clean, efficient solutions 
            to complex problems. With experience in modern web technologies, app development and a bit of artificial intelligenceI focused
            on trying on solve niche and novel problems.
          </p>
          
          <div className="mt-6 pt-6 border-t border-border">
            <p className="font-mono text-terminal-dim text-sm">
              Status: Currently Working at <a className="underline" href="https://www.hoomans.co/">Hoomans</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;