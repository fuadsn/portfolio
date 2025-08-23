const Contact = () => {
  const contactMethods = [
    { method: "github", value: "github.com/bitlessme", href: "https://github.com/bitlessme" },
    { method: "linkedin", value: "linkedin.com/in/johndoe", href: "https://linkedin.com/in/johndoe" },
    { method: "twttr/x", value: "x.com/ghostpersin", href: "https://x.com/ghostpersin" }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="terminal-prompt mb-8">
          <span className="font-mono text-terminal-green">./contact --all</span>
        </div>
        
        <div className="terminal-border bg-card p-8 rounded">
          <div className="space-y-4">
            {contactMethods.map((contact, index) => (
              <div key={index} className="flex items-center gap-4">
                <span className="font-mono text-terminal-green w-20">
                  {contact.method}:
                </span>
                <a 
                  href={contact.href}
                  className="font-inter font-extralight text-foreground hover:text-terminal-green transition-colors"
                  target={contact.method !== 'email' ? '_blank' : undefined}
                  rel={contact.method !== 'email' ? 'noopener noreferrer' : undefined}
                >
                  {contact.value}
                </a>
              </div>
            ))}
          </div>
          
          <div className="mt-8 pt-6 border-t border-border">
            <p className="font-mono text-terminal-dim text-sm">
              {"> Ready to collaborate? Let's build something amazing together."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;