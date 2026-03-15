const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground max-w-2xl mx-auto px-6 py-16 opacity-80">
      <h1 className="text-4xl">Fuad Sanin</h1>
      <span className="flex justify-between mt-2">
        <p className="text-lg">Software Engineer</p>
        <p className="text-lg">
          Currently{" "}
          <a
            href="https://hoomans.co"
            target="_blank"
            rel="noopener noreferrer"
          >
            @Hoomans.co
          </a>
        </p>
      </span>
      <div className="flex justify-between mt-1">
        <p className="text-md">Kochi, Kerala</p>
        <span className="flex gap-4 text-md underline">
          <a href="/work">Work</a>
          <a href="/blog">Blog</a>
          <span className="opacity-30">|</span>
          <a href="https://github.com/fuadsn" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="mailto:fuadsanin2665@gmail.com">Email</a>
        </span>
      </div>
      <img
        src="/cat-paris.gif"
        alt="Cat in Paris rain"
        className="w-full mt-8 rounded-xl object-cover h-44 grayscale hover:grayscale-0 transition-all duration-300"
      />
      <p className="text-lg mt-8">
        Wanted to build things. Didn't know how, so I learned.
      </p>
      
      <p className="text-lg mt-8">
        Now solving problems with whatever I can get my hands on. Javascript, Python, Flutter and more.
      </p>
      <p className="text-lg mt-8">
        I think the most things people are stupid but that doesn't mean they're wrong. So build whatever the fuck you want and let them be stupid.
      </p>
      <p className="text-lg mt-12 italic opacity-60">
        "The ability to learn and willingness to adapt" - <br />
        sum random aah guy
      </p>
    </main>
  );
};

export default Index;
