const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <img
        src="/cat-paris.gif"
        alt="Cat in Paris rain"
        className="w-full object-cover h-60 w-screen"
      />
      <div className="bg-background text-foreground max-w-8xl mx-auto px-6 py-10 opacity-80 flex gap-24 -ml-1 sm:pl-28">
        <nav className="hidden md:flex flex-col gap-2 text-xl mt-12">
          <a href="/blog">~Blog</a>
          <a href="/work">~Work</a>
        </nav>
        <div>
          <h1 className="text-4xl">Fuad Sanin</h1>
          <span className="flex justify-between mt-2">
            <p className="text-lg">
              Currently{" "}
              <a
                href="https://hoomans.co"
                target="_blank"
                rel="noopener noreferrer"
              >
                @ Hoomans.co
              </a>
            </p>
            <p className="text-md">Kerala, India</p>
          </span>
          <nav className="flex gap-4 mt-4 md:hidden">
            <a href="/blog">Blog</a>
            <a href="/work">Work</a>
          </nav>
          <div className="sm:max-w-3xl sm:mr-40">
            <p className="text-lg mt-8">
              Wanted to build things. Didn't know how, so I learned.
            </p>
            <p className="text-lg mt-8">
              Now solving problems with whatever I can get my hands on.
              Javascript, Python, Flutter and more.
            </p>
            <p className="text-lg mt-8">
              Most things people do are stupid but that doesn't mean they're
              wrong. So build whatever the fuck you want and let them be stupid.
            </p>
            <p className="text-lg mt-12 italic opacity-60">
              "The ability to learn and willingness to adapt" - <br />
              sum random aah guy (personal motto)
            </p>
          </div>
          <div className="flex gap-4 mt-8 underline">
            <a
              href="https://github.com/fuadsn"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a href="mailto:fuadsanin2665@gmail.com">Email</a>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Index;
